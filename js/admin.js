// admin.js - handling admin actions: save campaign to backend and interact with smart contract for registration & disbursement
// Assumes web3-connection.js exposes connectWallet(), getWeb3(), getAccount(), and contract helper utilities

document.addEventListener('DOMContentLoaded', () => {
    const connectBtn = document.getElementById('connectWalletBtn');
    const adminWallet = document.getElementById('adminWallet');

    async function refreshAccount() {
        if (window.getAccount) {
            const acc = await window.getAccount();
            adminWallet.textContent = acc ? acc : '';
        }
    }

    connectBtn.addEventListener('click', async () => {
        if (window.connectWallet) {
            await window.connectWallet();
            await refreshAccount();
        } else {
            alert('web3-connection.js chưa được cấu hình để kết nối ví');
        }
    });

    refreshAccount();

    // Preview media
    const mediaFile = document.getElementById('mediaFile');
    const mediaPreview = document.getElementById('mediaPreview');
    mediaFile.addEventListener('change', () => {
        const f = mediaFile.files[0];
        mediaPreview.innerHTML = '';
        if (!f) return;
        const url = URL.createObjectURL(f);
        if (f.type.startsWith('video/')) {
            const v = document.createElement('video');
            v.src = url; v.controls = true; v.style.maxWidth = '100%';
            mediaPreview.appendChild(v);
        } else {
            const img = document.createElement('img');
            img.src = url; img.style.maxWidth = '100%';
            mediaPreview.appendChild(img);
        }
    });

    const qrFile = document.getElementById('qrFile');
    const qrPreview = document.getElementById('qrPreview');
    qrFile.addEventListener('change', () => {
        const f = qrFile.files[0];
        qrPreview.innerHTML = '';
        if (!f) return;
        const url = URL.createObjectURL(f);
        const img = document.createElement('img');
        img.src = url; img.style.maxWidth = '200px';
        qrPreview.appendChild(img);
    });

    // Submit campaign to backend (Database)
    const campaignForm = document.getElementById('campaignForm');
    campaignForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const payload = {
            title: document.getElementById('title').value,
            description: document.getElementById('description').value,
            mediaUrl: document.getElementById('mediaUrl').value || null,
            targetAmount: document.getElementById('targetAmount').value,
            location: document.getElementById('location').value,
            specificGoals: document.getElementById('specificGoals').value,
            campaignContractAddress: document.getElementById('campaignContractAddress').value,
            qrUrl: document.getElementById('qrUrl').value || null,
            createdAt: new Date().toISOString()
        };

        // If files uploaded, we attempt to upload them to a backend endpoint /api/upload (not implemented here)
        // This code prepares FormData but requires a backend to accept and store files.
        const formData = new FormData();
        formData.append('meta', JSON.stringify(payload));
        const mFile = document.getElementById('mediaFile').files[0];
        if (mFile) formData.append('mediaFile', mFile);
        const qFile = document.getElementById('qrFile').files[0];
        if (qFile) formData.append('qrFile', qFile);

        const alertBox = document.getElementById('createAlert');
        alertBox.innerHTML = '';

        try {
            // Replace the URL below with your backend endpoint that saves campaign to DB
            const res = await fetch('/api/admin/campaigns', {
                method: 'POST',
                body: formData
            });
            if (!res.ok) throw new Error('Lưu vào database thất bại');
            const data = await res.json();
            alertBox.innerHTML = `<div class="alert alert-success">Chiến dịch đã được lưu (ID: ${data.id}). Bạn có thể đăng địa chỉ lên Blockchain.</div>`;
        } catch (err) {
            console.error(err);
            alertBox.innerHTML = `<div class="alert alert-danger">Lỗi: ${err.message}</div>`;
        }
    });

    // Register campaign address on blockchain (call factory or registry contract)
    const registerBtn = document.getElementById('registerOnChainBtn');
    registerBtn.addEventListener('click', async () => {
        const contractAddr = document.getElementById('campaignContractAddress').value;
        if (!contractAddr) return alert('Nhập địa chỉ Smart Contract của chiến dịch');
        if (!window.getWeb3) return alert('Thiết lập web3 chưa sẵn sàng');

        try {
            const web3 = await window.getWeb3();
            const accounts = await web3.eth.getAccounts();
            if (!accounts || !accounts[0]) return alert('Kết nối ví trước khi thực hiện');

            // Example: assume there's a Registry contract ABI available at window.registryAbi and address at window.registryAddress
            if (!window.registryAbi || !window.registryAddress) return alert('Thiếu ABI hoặc address của Registry contract. Cập nhật web3-connection.js');

            const registry = new web3.eth.Contract(window.registryAbi, window.registryAddress);
            const tx = await registry.methods.registerCampaign(contractAddr).send({ from: accounts[0] });
            alert('Đăng ký chiến dịch lên Blockchain thành công. TxHash: ' + tx.transactionHash);
        } catch (err) {
            console.error(err);
            alert('Lỗi khi đăng ký lên blockchain: ' + (err.message || err));
        }
    });

    // Disburse form
    const disburseForm = document.getElementById('disburseForm');
    const recentTxs = document.getElementById('recentTxs');

    disburseForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const campaignAddr = document.getElementById('disburseCampaignAddress').value;
        const amount = document.getElementById('disburseAmount').value;
        const recipient = document.getElementById('recipientAddress').value;

        if (!window.getWeb3) return alert('Thiết lập web3 chưa sẵn sàng');

        try {
            const web3 = await window.getWeb3();
            const accounts = await web3.eth.getAccounts();
            if (!accounts || !accounts[0]) return alert('Kết nối ví admin trước');

            // Assume the campaign contract exposes a function disburse(address recipient, uint256 amountWei)
            const campaignAbi = window.campaignAbi; // should be provided in web3-connection.js or loaded globally
            if (!campaignAbi) return alert('Thiếu ABI của campaign contract. Cập nhật web3-connection.js');

            const campaign = new web3.eth.Contract(campaignAbi, campaignAddr);
            const valueWei = web3.utils.toWei(amount.toString(), 'ether');

            // call disburse function which must be implemented in the campaign smart contract
            const tx = await campaign.methods.disburse(recipient, valueWei).send({ from: accounts[0] });

            // Show tx info and optionally save to backend for listing
            const txInfo = {
                txHash: tx.transactionHash,
                from: accounts[0],
                to: recipient,
                amount: amount,
                time: new Date().toISOString()
            };

            // Save proof to backend for transparency (endpoint not implemented here)
            try {
                await fetch('/api/admin/disbursements', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(txInfo)
                });
            } catch (e) {
                console.warn('Không thể lưu giao dịch vào backend:', e);
            }

            addRecentTx(txInfo);
            const alertBox = document.getElementById('disburseAlert');
            alertBox.innerHTML = `<div class="alert alert-success">Giải ngân thành công. TxHash: ${tx.transactionHash}</div>`;
        } catch (err) {
            console.error(err);
            const alertBox = document.getElementById('disburseAlert');
            alertBox.innerHTML = `<div class="alert alert-danger">Lỗi: ${err.message || err}</div>`;
        }
    });

    function addRecentTx(tx) {
        const row = document.createElement('div');
        row.className = 'border rounded p-2 mb-2';
        row.innerHTML = `<div><strong>Tx:</strong> <a href="#" target="_blank">${tx.txHash}</a></div>
                         <div><strong>Từ:</strong> ${tx.from}</div>
                         <div><strong>Đến:</strong> ${tx.to}</div>
                         <div><strong>Số tiền (ETH):</strong> ${tx.amount}</div>
                         <div><small class="text-muted">${tx.time}</small></div>`;
        recentTxs.prepend(row);
    }

    // Load recent disbursements from backend (if exists)
    (async function loadRecent() {
        try {
            const res = await fetch('/api/admin/disbursements?limit=10');
            if (!res.ok) return;
            const items = await res.json();
            items.forEach(addRecentTx);
        } catch (e) {
            // ignore
        }
    })();
});

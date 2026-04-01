// Common JS functions for Vendor Dashboard
document.addEventListener('DOMContentLoaded', () => {
    // Currency conversion logic (mockup)
    const rate = 1950; // 1 GBP = 1950 NGN
    const gbpInputs = document.querySelectorAll('.gbp-input');
    const ngnOutputs = document.querySelectorAll('.ngn-output');

    gbpInputs.forEach((input, index) => {
        input.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value) || 0;
            if (ngnOutputs[index]) {
                ngnOutputs[index].textContent = `₦${(val * rate).toLocaleString()}`;
            }
        });
    });
});

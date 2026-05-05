'use client'

export default function PayInvoiceButton({
  invoiceId,
  amount,
  stripePaymentLink,
}: {
  invoiceId: string
  amount: number
  stripePaymentLink: string | null
}) {
  function handlePay() {
    if (stripePaymentLink) {
      window.open(stripePaymentLink, '_blank')
    } else {
      alert('Payment link not set up yet. Please contact your VA.')
    }
  }

  return (
    <button
      onClick={handlePay}
      style={{
        width: '100%',
        padding: '12px',
        background: 'transparent',
        border: '0.5px solid #c8a96e',
        borderRadius: '9px',
        fontFamily: 'DM Sans, sans-serif',
        fontSize: '14px',
        fontWeight: 500,
        color: '#c8a96e',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
        transition: 'background 0.15s',
      }}
      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(200,169,110,0.08)')}
      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
    >
      💳 Pay ${(amount / 100).toFixed(2)} with card ↗
    </button>
  )
}

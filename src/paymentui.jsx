import React, { useState } from 'react'
import { paymentData } from './data.js'

export default function Paymentui() {
  const [amountInput, setAmountInput] = useState('')
  const [filteredSchemes, setFilteredSchemes] = useState([])
  const [selectedSchemeName, setSelectedSchemeName] = useState('')
  const [selectedServiceName, setSelectedServiceName] = useState('')
  const [selectedSubService, setSelectedSubService] = useState(null)
  const [selectedChargeIndex, setSelectedChargeIndex] = useState(null)
  const [paymentSummary, setPaymentSummary] = useState('')
  const [totalAmount, setTotalAmount] = useState(null)

  const handleAmountSubmit = () => {
    const value = Number(amountInput)
    if (!value) {
      setFilteredSchemes([])
      setSelectedSchemeName('')
      setSelectedServiceName('')
      setSelectedSubService(null)
      setSelectedChargeIndex(null)
      setPaymentSummary('')
      setTotalAmount(null)
      return
    }

    const matches = paymentData.filter((item) => item.amount === value)
    setFilteredSchemes(matches)
    setSelectedSchemeName(matches.length ? matches[0].schemeName : '')
    setSelectedServiceName('')
    setSelectedSubService(null)
    setSelectedChargeIndex(null)
    setPaymentSummary('')
    setTotalAmount(null)
  }

  const selectedScheme =
    filteredSchemes.find((scheme) => scheme.schemeName === selectedSchemeName) ||
    filteredSchemes[0] ||
    null

  const serviceNames = selectedScheme
    ? Array.from(new Set(selectedScheme.servcies.map((item) => item.servcieName)))
    : []

  const filteredServiceItems = selectedScheme
    ? selectedScheme.servcies.filter((item) => item.servcieName === selectedServiceName)
    : []

  const selectedCharge =
    selectedSubService && selectedChargeIndex != null
      ? selectedSubService.Charges[selectedChargeIndex]
      : null

  const handleSchemeChange = (event) => {
    setSelectedSchemeName(event.target.value)
    setSelectedServiceName('')
    setSelectedSubService(null)
    setSelectedChargeIndex(null)
    setPaymentSummary('')
    setTotalAmount(null)
  }

  const handleServiceChange = (event) => {
    setSelectedServiceName(event.target.value)
    setSelectedSubService(null)
    setSelectedChargeIndex(null)
    setPaymentSummary('')
    setTotalAmount(null)
  }

  const handlePayClick = () => {
    if (!selectedSubService || !selectedCharge) {
      setPaymentSummary('Please choose a subservice and payment method before paying.')
      setTotalAmount(null)
      return
    }

    const amount = Number(amountInput)
    const charge = selectedCharge
    let finalAmount = amount
    let feeDescription = 'No extra charge applied.'

    if (charge.paymentMode.toLowerCase() === 'creditcard') {
      const fee = Number(charge.processingFee)
      finalAmount = amount + fee
      feeDescription = `CreditCard selected: fixed processing fee ₹${fee}`
    } else if (charge.paymentMode.toLowerCase() === 'upi') {
      const percent = Number(charge.processingPercentage)
      const fee = (amount * percent) / 100
      finalAmount = amount + fee
      feeDescription = `UPI selected: ${percent}% processing fee = ₹${fee.toFixed(2)}`
    } else {
      feeDescription = `Payment mode ${charge.paymentMode} selected: no extra fee defined.`
    }

    setTotalAmount(finalAmount)
    setPaymentSummary(
      `Paying ₹${amount} for ${selectedScheme.schemeName} / ${selectedServiceName} / ${selectedSubService.subService} with ${charge.paymentMethod}. ${feeDescription}`
    )
  }

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      <h2>Amount & Scheme Lookup</h2>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        <input
          type="number"
          value={amountInput}
          onChange={(event) => setAmountInput(event.target.value)}
          placeholder="Enter amount"
          style={{ padding: 8, borderRadius: 4, border: '1px solid #ccc', minWidth: 180 }}
        />
        <button onClick={handleAmountSubmit} style={{ padding: '8px 16px', borderRadius: 4 }}>
          Submit
        </button>
      </div>

      <div style={{ marginBottom: 24 }}>
        <strong>Matched schemes:</strong> {filteredSchemes.length}
      </div>

      {selectedScheme ? (
        <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8, marginBottom: 24 }}>
          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>
              Choose a scheme:
            </label>
            <select value={selectedSchemeName} onChange={handleSchemeChange} style={{ width: '100%', padding: 8 }}>
              {filteredSchemes.map((scheme) => (
                <option key={scheme.schemeName} value={scheme.schemeName}>
                  {scheme.schemeName} ({scheme.amount})
                </option>
              ))}
            </select>
          </div>

          <div style={{ marginBottom: 12 }}>
            <label style={{ display: 'block', marginBottom: 4 }}>Choose a service name:</label>
            <select value={selectedServiceName} onChange={handleServiceChange} style={{ width: '100%', padding: 8 }}>
              <option value="">Select service</option>
              {serviceNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>

          {selectedServiceName && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}>
                <strong>Select subservice:</strong>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {filteredServiceItems.map((item, index) => (
                  <button
                    key={`${item.subService}-${index}`}
                    type="button"
                    onClick={() => {
                      setSelectedSubService(item)
                      setSelectedChargeIndex(null)
                      setPaymentSummary('')
                      setTotalAmount(null)
                    }}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 4,
                      border: selectedSubService === item ? '2px solid #007bff' : '1px solid #ccc',
                      background: selectedSubService === item ? '#e7f1ff' : '#fff',
                      cursor: 'pointer'
                    }}
                  >
                    {item.subService}
                  </button>
                ))}
              </div>
            </div>
          )}

          {selectedSubService && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ marginBottom: 8 }}>
                <label style={{ display: 'block', marginBottom: 4 }}>Choose payment method:</label>
                <select
                  value={selectedChargeIndex ?? ''}
                  onChange={(event) => setSelectedChargeIndex(Number(event.target.value))}
                  style={{ width: '100%', padding: 8 }}
                >
                  <option value="">Select payment method</option>
                  {selectedSubService.Charges.map((charge, index) => (
                    <option key={`${charge.paymentMethod}-${index}`} value={index}>
                      {charge.paymentMode} - {charge.paymentMethod}
                    </option>
                  ))}
                </select>
              </div>

              <button type="button" onClick={handlePayClick} style={{ padding: '10px 18px', borderRadius: 4 }}>
                Pay
              </button>
            </div>
          )}

          {paymentSummary && (
            <div style={{ marginTop: 16, padding: 16, border: '1px solid #ccc', borderRadius: 8, background: '#fbfbfb' }}>
              <div>{paymentSummary}</div>
              {totalAmount != null && (
                <div style={{ marginTop: 8, fontWeight: 700 }}>Total amount to pay: ₹{totalAmount.toFixed(2)}</div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div>Please enter an amount like 200 to see matching schemes and services.</div>
      )}
    </div>
  )
}

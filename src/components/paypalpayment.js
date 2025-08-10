// src/components/PayPalPayment.js
import React, { useEffect } from 'react';

const PayPalPayment = ({ amount, onSuccess, onError }) => {
  useEffect(() => {
    if (window.paypal) {
      window.paypal.Buttons({
        createOrder: (data, actions) => {
          return actions.order.create({
            purchase_units: [{
              amount: {
                currency_code: 'USD',
                value: amount,
              },
            }],
          });
        },
        onApprove: async (data, actions) => {
          try {
            const details = await actions.order.capture();
            onSuccess(details);
          } catch (error) {
            onError(error);
          }
        },
        onError: (err) => {
          onError(err);
        },
      }).render('#paypal-button-container');
    }
  }, [amount, onSuccess, onError]);

  return (
    <div id="paypal-button-container" style={{ marginTop: '20px' }}></div>
  );
};

export default PayPalPayment;

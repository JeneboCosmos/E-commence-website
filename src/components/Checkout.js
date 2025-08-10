import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";

const PaymentForm = ({ cartItems }) => {
  const [formData, setFormData] = useState({
    email: "",
    amount: "",
    network: "mtn",
    phone: "",
    fullName: "",
    address: "",
    country: "",
    city: "",
    postalCode: "",
  });

  const [loading, setLoading] = useState(false);
  const shippingPrice = 10; // Example shipping price
  

  // Calculate total amount based on cart items and shipping price
  useEffect(() => {
    const totalItemPrice = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setFormData((prevData) => ({ ...prevData, amount: totalItemPrice + shippingPrice }));
  }, [cartItems]);

  // Handle form data input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
  
    try {
      // Debug: Log cartItems before processing
      console.log("🛒 Cart Items:", JSON.stringify(cartItems, null, 2));
  
      const paymentResponse = await fetch("http://localhost:5000/api/payment/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
  
      const paymentData = await paymentResponse.json();
      console.log("✅ Payment Response:", paymentData);
  
      if (paymentData.status) {
        // Fix: Ensure 'product' is correctly set
        const orderItems = cartItems.map((item) => ({
          name: item.name,  
          quantity: item.quantity,  
          price: item.price,  
          product: item.product?._id || item._id,  // Ensure ObjectId
          imageURL: item.image || item.imageURL,  
        }));
  
        // Debug: Log mapped orderItems before sending
        console.log("📦 Mapped Order Items:", JSON.stringify(orderItems, null, 2));
  
        const orderDetails = {
          orderItems,
          shippingAddress: {
            name: formData.fullName,
            address: formData.address,
            country: formData.country,
            city: formData.city,
            postalCode: formData.postalCode,
            email: formData.email,
            contact: formData.phone,
          },
          paymentMethod: "Mobile Money",
          itemsPrice: formData.amount - shippingPrice,
          shippingPrice,
          totalPrice: formData.amount,
          paymentResult: paymentData.data,
        };
  
        console.log("🚀 Final Order Details:", JSON.stringify(orderDetails, null, 2));
  
        const orderResponse = await fetch("http://localhost:5000/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderDetails),
        });
  
        const orderData = await orderResponse.json();
        console.log("📦 Order Response:", orderData);
        
  
        if (orderResponse.ok) {
          toast.success("Redirecting to Paystack...");
          setTimeout(() => {
            window.location.href = paymentData.data.authorization_url;
          }, 2000);
          // Redirect after a delay to allow toast message to show
          
        } else {
          toast.error(orderData.message || "Order creation failed!");
          setLoading(false);
        }
      } else {
        toast.error(paymentData.message || "Payment failed!");
        setLoading(false);
      }
    } catch (error) {
      console.error("❌ Payment Error:", error);
      toast.error("Error processing payment. Check console.");
      setLoading(false);
    }
  };
  
  
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Mobile Money Payment</h2>
      <div style={styles.layout}>
        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Dynamically render form fields */}
          {["fullName", "address", "country", "city", "postalCode", "email", "phone"].map((field, index) => (
            <div key={index} style={styles.inputGroup}>
              <label style={styles.label}>{field.replace(/([A-Z])/g, ' $1').trim()}:</label>
              <input type="text" name={field} value={formData[field]} onChange={handleChange} required style={styles.input} />
            </div>
          ))}

          {/* Network selector */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Network:</label>
            <select name="network" value={formData.network} onChange={handleChange} style={styles.select}>
              <option value="mtn">MTN</option>
              <option value="vodafone">Vodafone</option>
              <option value="airtel-tigo">Airtel-Tigo</option>
            </select>
          </div>

          {/* Submit button */}
          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Processing..." : "Pay Now"}
          </button>
        </form>

        {/* Order summary */}
        <div style={styles.summary}>
          <h3>Order Summary</h3>
          <p><strong>Items Price:</strong> GHS {formData.amount - shippingPrice}</p>
          <p><strong>Shipping Price:</strong> GHS {shippingPrice}</p>
          <p><strong>Total Amount:</strong> GHS {formData.amount}</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { maxWidth: "800px", margin: "auto", padding: "20px", background: "#fff", borderRadius: "8px", boxShadow: "0px 0px 10px rgba(0,0,0,0.1)" },
  title: { textAlign: "center", color: "#333" },
  layout: { display: "flex", justifyContent: "space-between", gap: "20px" },
  form: { flex: "1", display: "flex", flexDirection: "column" },
  summary: { flex: "0.5", padding: "20px", background: "#f8f9fa", borderRadius: "8px", textAlign: "left" },
  inputGroup: { marginBottom: "15px" },
  label: { fontWeight: "bold", display: "block", marginBottom: "5px" },
  input: { width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" },
  select: { width: "100%", padding: "8px", borderRadius: "4px", border: "1px solid #ccc" },
  button: { background: "#28a745", color: "#fff", padding: "10px", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "16px" },
};

export default PaymentForm;



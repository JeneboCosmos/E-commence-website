import React, { useState, useEffect } from 'react';

const AppStore = () => {
  const [Products, setProducts] = useState([]);
  const [phones, setPhones] = useState([]);
  const [laptops, setLaptops] = useState([]);
  const [tablets, setTablets] = useState([]);

  useEffect(() => {
    // Replace with your actual API endpoint
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(data => {
        setProducts(data);
        filterCategories(data);
      })
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  const filterCategories = (allProducts) => {
    const phones = allProducts.filter(product => product.category === 'electronics' && product.title.toLowerCase().includes('phone'));
    const laptops = allProducts.filter(product => product.category === 'electronics' && product.title.toLowerCase().includes('laptop'));
    const tablets = allProducts.filter(product => product.category === 'electronics' && product.title.toLowerCase().includes('tablet'));

    setPhones(phones);
    setLaptops(laptops);
    setTablets(tablets);
  };

  return (
    <div>
      <h1>Store Products</h1>
      
      <h2>Phones</h2>
      <ul>
        {phones.map(phone => (
          <li key={phone.id}>{phone.title} - ${phone.price}</li>
        ))}
      </ul>

      <h2>Laptops</h2>
      <ul>
        {laptops.map(laptop => (
          <li key={laptop.id}>{laptop.title} - ${laptop.price}</li>
        ))}
      </ul>

      <h2>Tablets</h2>
      <ul>
        {tablets.map(tablet => (
          <li key={tablet.id}>{tablet.title} - ${tablet.price}</li>
        ))}
      </ul>
    </div>
  );
};

export default AppStore;

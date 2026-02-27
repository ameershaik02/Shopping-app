import { useState } from "react";
import "./ShoppingApp.css";
import ProductCard from "./ProductCard";

const ShoppingApp = () => {
  const [search, setsearch] = useState("");

  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const displayCart = () => {
    setShowCart(!showCart);
  };

  const handleSearch = (e) => {
    setsearch(e.target.value);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove))
  }
  return (
    <>
      <div className="searchBar">
        <h4>Codeazy</h4>
        <h4>Codeazy</h4>
        <input
          type="text"
          value={search}
          onChange={handleSearch}
          placeholder="Search Product ..."
        />
        <button className="search-btn">search</button>
        <button className="img-btn" onClick={displayCart}></button>
      </div>
      {showCart && (
        <div className="cart-container">
          <h2>Cart Items</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="cart-item">
                <img alt="Cart" src={item.image} width="100" />
                <h4>{item.name}</h4>
                <p>{item.price}</p>
                <button className="remove-btn" onClick={() => removeFromCart(index)}>Remove</button>
              </div>
            ))
          )}
        </div>
      )}
      <div className="productsDescription">
        <div className="product">
          <ProductCard
            image="https://images.openai.com/static-rsc-1/dwNntDPF8Lwq6fqgd04SeQWHPAnM9BX_MOVQ6aU-bjqSp7E4Ui8Sp5cMO9z08fn45h6MGLA_0zHG1F6BP6tXBmyWcqy3F2aKGla29kQx7jy-9Mj8uHDR5RIjrNrRiQ1Tdlg0NyxNjfFRImod4HoyAnJyc2V1Qm_BqiOHNDk8N6VzZddIj9BctDDC8jkQtiv_O8_Iwlq-l3G1eS5TWytzAtoqdt5fpDOLlO1cVDQpb6g"
            name="Apple MacBook Air M2"
            price="₹68,990"
            stockAvailable="Yes"
            addToCart={addToCart}
          />
        </div>

        <div className="product">
          <ProductCard
            image="https://images.openai.com/static-rsc-1/AY3A-MvqPO9d_tm4kCnvITr9n2Wc-s5S2dJJHYVnvWObMTZBZ-WYHmajgd9pSWmmfF3hmV6Rzl4WcNhQMNHn0zBzrUWRG61byOHL8-Z7I4CUYWJsp64kpYKVOB8JO4Ftd_cegkpPJw_1FAhDQUqlE6rB9eGgUYjLrmr4FVkWhQ13zWaY_3G5mr8ZgjJZJurJ3R6K3sSDvj0-uY53Q4SXOape6eG56EcnAmghPc-YTi585z-i4a_f_eeuZ6LsK3NaSiPEuuS11bTvgCtXDxwsRA"
            name="ASUS VivoBook 15"
            price="₹30,990"
            stockAvailable="yes"
            addToCart={addToCart}
          />
        </div>

        <div className="product">
          <ProductCard
            image="https://images.openai.com/static-rsc-1/itaPWjO82z3WQepUORIteXm-dhxMtZ0b40i8ZHBUqnXPLQNbbNhs6Fumk3K9qMVKVhPFCk7k0g9ekNJ8Q9Tc63vUkRXQx0zlbo_i5HaVnkttn7c6oNDBLB99Q88Sde5N9Pvs3vigo4YTBkKBmSaU4PeDCZQf99LNFR5Rf7HOPbAtcZzYcQK92ONYXEb2qpy53c-mIYosr-OL5bgzZHSmUaXXac0PR2XSj5afMss7Gx0Tup4WP6jlJxlip-9qBkRXnGOXDjY2jEtddyr8ymzxHA"
            name="Dell Inspiron 16"
            price="₹66,889"
            stockAvailable="yes"
            addToCart={addToCart}
          />
        </div>

        <div className="product">
          <ProductCard
            image="https://images.openai.com/static-rsc-1/xaEgQhVbtGitFWNiqWqRKxQyLNH_HWMAPqX8nQhflM2efHce4leUpkcE5fD-jkio2_A5ZPVQMqOv2sifKO4ITJBl6sgkQ3ugq2N1dyS3u4ljeSGhYx7xWvEDO_A5w1oWA3HT-uF-pDJDm7daDaLgmTqi_KusKepuZNJI5LbehOowFLhy67TIdd319QzVIwGR8e9cXONC7u_ewYRJWQgI4z3r5ErTRaW-r-J092J78_I"
            name="Lenovo IdeaPad Slim 3"
            price="₹40,490"
            stockAvailable="yes"
            addToCart={addToCart}
          />
        </div>

        <div className="product">
          <ProductCard
            image="https://images.openai.com/static-rsc-1/SyPaPUhnnmSBApk1yHhSn6n1SdqnYu3C8vubV9PJkgfVeHzpIg9gdACd_7ds9RKLPfT72sIATJEF29sGvLtpGHqOOF9SRTtIOjKie6gjh6wYN0TArzMslC2zNvQMcWSSfxFUkM0mlmVgISse1gcTsS78J9FYJqCePypxL1zPEhaHK9JzASSOCxxZurIev-zAB0GKguQE5w7jV_DSdMhZdXZ3Gin5KsdfuX6kwZMV_F0uSyw-u9cNd-1GJ3aNMaXPs9bbN0eJ9Eq8txquN4I0lw"
            name="HP Pavilion 15"
            price="₹51,990"
            stockAvailable="No"
            addToCart={addToCart}
          />
        </div>
        <div className="product">
          <ProductCard
            image="https://images.openai.com/static-rsc-1/q413BaVvWjsTpLH3wz1SBBtTx53fMrnaO0cMO5ko5xwQkYiQQv06fde-fZvqX7ume9r3GcOJYsZ-dfZqEI-A8IlDOq2gLrgkJliXzqK5azqHmw6Wd25Z5q1YteeTB5-TKbeg0XFEQm6sUsTtoHRp-MAg9L2FMlv15NIig9U_ucsh_DTAykgye6FxoVb98jPAxO_cNogsCvDUrQKYQ5D7t9grNTDZPXZjk7PJieV6LPmKmd00cEJ-EBcdch6zEDXBOS6OfK2FmwAxHgI3mx4fFg"
            name="ASUS ROG Strix G16"
            price="₹1,08,990"
            stockAvailable="Yes"
            addToCart={addToCart}
          />
        </div>

        <div className="product">
          <ProductCard
            image="https://images.openai.com/static-rsc-1/v_Q6edbCbRJz4aYChzXYqaH2AV8c4FJ_wjuYqimqRXEsUMIRX90PNYZ4bfAnZJ8-IXruDTT6VM-jEE89krexsatW7NBUyngDr5QlLc2SxuYYpcuPGjru_rfrKMDpbMg5xAfsUERdEXpVLIcAcPUHN1VWfxYLxEA0lstCWbv6ZfCi-drzHzczO9gU8ZUlULqr7ZadxTavaHc8Moz1wnMDXH4tLw2jbBYDyJNGn9n_PMI"
            name="Dell XPS 13"
            price="₹2,27,740"
            stockAvailable="Yes"
            addToCart={addToCart}
          />
        </div>

        <div className="product">
          <ProductCard
            image="https://images.openai.com/static-rsc-1/Xjjn2Xf2dWBt3tyf3dRKa_odPCwUAXk5zCZ7Q4iw619Rd1o47UMtwW8bl5myns_KmidQjYBcIYigWUMdgyzqDyxSP_dpm1jzJGCcNQwzUw6X7FrwHyokxu4d7jxxBi8omthjh543UqBgBeSMdk0aShGofn0WISfv7pSrTfrQBWTVUdXae4egENHNoy44liY945sxtuxlGYvvkPGZANrxWy98bKEXhdV4qfTrTVf_fYDmqNK17Lm-SLDKixyY1p8yXihNG-tAu6NLnHmICaVhhg"
            name="ASUS TUF Gaming A15"
            price="₹74,990"
            stockAvailable="No"
            addToCart={addToCart}
          />
        </div>

        <div className="product">
          <ProductCard
            image="https://images.openai.com/static-rsc-1/HHnuaO8zWOKu9_GMHDpzFUny7u5pXXkB7ouIdbPUM7HL7KSpC1obsT_fp4YgA8dCeR-NdLgh0lJsoJGXq39e9vH4q9vZNtqWlP7bESsJJhF-H48pzmv5nBa69v5lPVa__na2vJWoFZylZ_tdMPqikgGK2ptHeXI3SQh66653HzTfR0GlXFuQVqDmtA87rJ2n9r3HAmLVKSSVAi30yJKrFgo8dVR5wnel8npg1mR5_eY"
            name="Lenovo Legion 5"
            price="₹1,41,777"
            stockAvailable="Yes"
            addToCart={addToCart}
          />
        </div>

        <div className="product">
          <ProductCard
            image="https://images.openai.com/static-rsc-1/V__jwAkh3Khbk-C3YKznuhz_Dd0gkF9wmg1AW0CqkHSnSGmQ9MCFP9hkrXyrz8x_TpddWkAsFGMQ-wiuPogNJjKzMq-RJS9dwcpMRrt0H3xu6fGqF9cPGi2yxJ8YVayVFzTGurXcESs3-HherRE17KTB8eKCndLHZlW8FmDmTxWaqukY-kAenDgHHIsE5zn9ustjsMk838MFzgF3d0idaxZ1xs9lMJnj9carTSr-gZaBGgTwgG6TtuxklEW9VkNHoXhiuCBlID9LySeR3QTYbQ"
            name="HP Victus Gaming Laptop"
            price="₹62,990"
            stockAvailable="Yes"
            addToCart={addToCart}
          />
        </div>
      </div>
    </>
  );
};

export default ShoppingApp;

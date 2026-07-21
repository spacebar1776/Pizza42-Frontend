import { useAuth0 } from "@auth0/auth0-react";
import { useState } from "react";
import { PageLayout } from "../components/page-layout";

export const OrdersPage = () => {
  const { user, getAccessTokenSilently } = useAuth0();
  const [selectedPizza, setSelectedPizza] = useState("");
  const [orders, setOrders] = useState([]);

  const pizzas = [
    "Cheese Pizza",
    "Pepperoni Pizza",
    "Meat Lovers Pizza",
  ];

  const selectPizza = (pizza) => {setSelectedPizza(pizza);
};
  const orderPizza = async () => {
    console.log("Submit button clicked!");
    if (!selectedPizza) {
         alert("Please select a pizza first.");
        return;
  }
    if (!user?.email_verified) {
        alert("Please verify your email before placing an order.");
        return;
    }
  const accessToken = await getAccessTokenSilently({
    authorizationParams: {
      audience: process.env.REACT_APP_AUTH0_AUDIENCE,
      scope: "create:orders",
    },
  });
  console.log("Got access token", accessToken);
  console.log(accessToken.split(".").length);
  const response = await fetch(
    `${process.env.REACT_APP_API_SERVER_URL}/api/orders`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        pizza: selectedPizza,
      }),
    }
  );
  console.log("Response status:", response.status);

  if (response.ok) {
    alert(`You ordered: ${selectedPizza}`);
}


  const data = await response.json();
  const historyResponse = await fetch(
  `${process.env.REACT_APP_API_SERVER_URL}/api/orders`,
  {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  }
);

const history = await historyResponse.json();

setOrders(history);
  console.log(data);
};
   
return (
    <PageLayout>
    <div className="content-layout">
        <h1 id="page-title" className="content__title">
        Orders Page
        </h1>
        <div className="content__body">
        <p id="page-description">
            <span>
            Order your delicious pizza here!
            </span>
        </p>
      
          <img
          src="/pizza-banner.png"
          alt="Happy Pizza"
          style={{
            width: "70%",
            maxWidth: "600px",
            height: "auto",
            }}
        />
        </div>
        <div>
<div style={{ marginBottom: "20px", marginTop: "20px" }}> 
    {pizzas.map((pizza) => (
        <button
        key={pizza}
        onClick={() => selectPizza(pizza)}
        >
        {pizza}
        </button>
    ))}
</div>
    </div>
    {selectedPizza && (
    <div className="content__body">
        <span> Your Selection:
        </span>
        <p>{selectedPizza}</p>
    </div>
    )}
    </div>
  
    <div style={{ marginBottom: "20px", marginLeft: "40px" }}> 
        <button type="button" onClick={orderPizza}>
            Sumbit Order
        </button>
    </div>
    
    </PageLayout>
);
};

import { useState } from "react";

function CustomerDetails({ onDetailsChange }) {
  const [name, setName] = useState("");
  const [orderType, setOrderType] = useState("Pickup");
  const [address, setAddress] = useState("");
  const [preferredTime, setPreferredTime] = useState("");

  const handleChange = (field, value) => {
    const updated = {
      name,
      orderType,
      address,
      preferredTime,
      [field]: value,
    };

    onDetailsChange(updated);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">

      <h3 className="font-bold text-lg text-[#082f49]">
        Customer Details
      </h3>

      <div>
        <label className="text-sm font-semibold text-slate-600">
          Your Name
        </label>

        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            handleChange("name", e.target.value);
          }}
          placeholder="Enter your name"
          className="w-full mt-1 p-3 border rounded-lg outline-none focus:border-teal-500"
        />
      </div>

      <div>
        <label className="text-sm font-semibold text-slate-600">
          Order Type
        </label>

        <div className="flex gap-3 mt-2">
          {["Pickup", "Delivery"].map((type) => (
            <label
              key={type}
              className="flex items-center gap-2 border rounded-lg p-3 flex-1 cursor-pointer"
            >
              <input
                type="radio"
                name="orderType"
                value={type}
                checked={orderType === type}
                onChange={(e) => {
                  setOrderType(e.target.value);
                  handleChange("orderType", e.target.value);
                }}
              />

              <span className="text-sm font-medium">
                {type}
              </span>
            </label>
          ))}
        </div>
      </div>

      {orderType === "Delivery" && (
        <div>
          <label className="text-sm font-semibold text-slate-600">
            Delivery Address
          </label>

          <textarea
            value={address}
            onChange={(e) => {
              setAddress(e.target.value);
              handleChange("address", e.target.value);
            }}
            placeholder="Enter complete delivery address"
            rows={3}
            className="w-full mt-1 p-3 border rounded-lg outline-none focus:border-teal-500"
          />
        </div>
      )}

      <div>
        <label className="text-sm font-semibold text-slate-600">
          Preferred Time
        </label>

        <input
          type="text"
          value={preferredTime}
          onChange={(e) => {
            setPreferredTime(e.target.value);
            handleChange("preferredTime", e.target.value);
          }}
          placeholder="Example: Today, 6 PM"
          className="w-full mt-1 p-3 border rounded-lg outline-none focus:border-teal-500"
        />
      </div>

    </div>
  );
}

export default CustomerDetails;
import React from "react";
import { QRCode } from "react-qr-code";
import "./Customer.StylePage.css";

const QRCodeGeneratorPage = ({ tableNumber = 1 }) => {
  // Use the local IP address of your computer instead of localhost
  // const url = `http://192.168.68.214:3000/menu/${tableNumber}`;  // Replace with your IP address
  const tableNum = Number(tableNumber) || 1;
  const url = `http://192.168.68.214:3000/menu/${tableNum}`;

  return (
    <div className="QRCode">
      <h3>Table - {tableNumber}</h3>
      <QRCode value={url} size={160} />
    </div>
  );
};

export default QRCodeGeneratorPage;

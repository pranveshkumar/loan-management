import React, { useEffect, useState } from "react";

export default function BorrowerDashboard() {
  const [loans, setLoans] = useState([]);
  const [amount, setAmount] = useState(5000);
  const [months, setMonths] = useState(6);
  const [interest, setInterest] = useState(12);

  // Load loans on page load
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("borrower_loans")) || [];
    setLoans(saved);
  }, []);

  // Save loans helper
  const saveLoans = (updatedLoans) => {
    setLoans(updatedLoans);
    localStorage.setItem("borrower_loans", JSON.stringify(updatedLoans));
  };

  // EMI calculation
  const calculateEMI = (p, r, n) => {
    const monthlyRate = r / 12 / 100;
    return Math.round(
      (p * monthlyRate * Math.pow(1 + monthlyRate, n)) /
        (Math.pow(1 + monthlyRate, n) - 1)
    );
  };

  // Create loan
  const createLoanRequest = () => {
    const emi = calculateEMI(amount, interest, months);
    const totalPayable = emi * months;

    const newLoan = {
      id: Date.now(),
      amount,
      months,
      interest,
      emi,
      totalPayable,
      paidEmis: 0,
      status: "ACTIVE",
      transactions: [],
    };

    saveLoans([...loans, newLoan]);
    alert("Loan request submitted successfully");
  };

  // Pay EMI (dummy)
  const payEmi = (id) => {
    const updated = loans.map((loan) => {
      if (loan.id === id && loan.paidEmis < loan.months) {
        return {
          ...loan,
          paidEmis: loan.paidEmis + 1,
          transactions: [
            ...loan.transactions,
            `EMI ${loan.paidEmis + 1} paid`,
          ],
        };
      }
      return loan;
    });

    saveLoans(updated);
  };

  // Delete loan
  const deleteLoan = (id) => {
    saveLoans(loans.filter((loan) => loan.id !== id));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome, Borrower</h1>
      <p>Role: BORROWER</p>

      <h2>Apply for Loan</h2>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        placeholder="Amount"
      />
      <input
        type="number"
        value={months}
        onChange={(e) => setMonths(Number(e.target.value))}
        placeholder="Months"
      />
      <input
        type="number"
        value={interest}
        onChange={(e) => setInterest(Number(e.target.value))}
        placeholder="Interest %"
      />
      <br />
      <button onClick={createLoanRequest}>Create Loan Request</button>

      <hr />

      {loans.length === 0 && <p>No loans created yet.</p>}

      {loans.map((loan) => (
        <div key={loan.id} style={{ marginBottom: "25px" }}>
          <h3>
            Loan ₹{loan.amount} @ {loan.interest}% for {loan.months} months
          </h3>
          <p>EMI: ₹{loan.emi}</p>
          <p>Total Payable: ₹{loan.totalPayable}</p>
          <p>
            Status: {loan.status} | Paid: {loan.paidEmis}/{loan.months}
          </p>

          <button onClick={() => payEmi(loan.id)}>Pay EMI (Dummy)</button>
          <button onClick={() => deleteLoan(loan.id)}>Delete</button>

          <h4>Transactions</h4>
          {loan.transactions.length === 0 ? (
            <p>No payments done yet.</p>
          ) : (
            <ul>
              {loan.transactions.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}

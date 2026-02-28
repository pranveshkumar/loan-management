import { useState, useEffect } from "react";

export default function LenderDashboard() {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    const storedLoans = JSON.parse(localStorage.getItem("loans")) || [];
    setLoans(storedLoans);
  }, []);

  const updateStatus = (index, status) => {
    const updated = [...loans];
    updated[index].status = status;
    localStorage.setItem("loans", JSON.stringify(updated));
    setLoans(updated);
    alert(`Loan ${status}`);
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Lender Dashboard ✅</h2>

      {loans.length === 0 ? (
        <p>No loan requests yet</p>
      ) : (
        loans.map((loan, i) => (
          <div key={i} className="border p-3 mb-3 rounded">
            <p><b>Amount:</b> ₹{loan.amount}</p>
            <p><b>Tenure:</b> {loan.tenure} months</p>
            <p><b>EMI:</b> ₹{loan.emi}</p>
            <p><b>Status:</b> {loan.status}</p>

            {loan.status === "PENDING" && (
              <div className="mt-2">
                <button
                  onClick={() => updateStatus(i, "APPROVED")}
                  className="mr-2"
                >
                  ✅ Approve
                </button>

                <button
                  onClick={() => updateStatus(i, "REJECTED")}
                >
                  ❌ Reject
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

import React, { useState, useEffect } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseFilter from "./components/ExpenseFilter";
import ExpenseChart from "./components/ExpenseChart";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState({ category: "All", sort: "recent", search: "" });

  // Load from localStorage
  useEffect(() => {
    const storedExpenses = JSON.parse(localStorage.getItem("expenses")) || [];
    setExpenses(storedExpenses);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (expense) => {
    setExpenses([expense, ...expenses]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  const filteredExpenses = expenses
    .filter((exp) =>
      filter.category === "All" ? true : exp.category === filter.category
    )
    .filter((exp) =>
      filter.search
        ? exp.note.toLowerCase().includes(filter.search.toLowerCase()) ||
          exp.date.includes(filter.search) ||
          exp.amount.toString().includes(filter.search)
        : true
    )
    .sort((a, b) =>
      filter.sort === "recent"
        ? new Date(b.date) - new Date(a.date)
        : b.amount - a.amount
    );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold text-center mb-6">Smart Expense Tracker</h1>

      <ExpenseForm addExpense={addExpense} />
      <ExpenseFilter filter={filter} setFilter={setFilter} />
      <ExpenseChart expenses={filteredExpenses} />
      <ExpenseList expenses={filteredExpenses} deleteExpense={deleteExpense} />
    </div>
  );
}

export default App;

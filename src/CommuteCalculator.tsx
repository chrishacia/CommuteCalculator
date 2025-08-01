import React, { useState } from 'react';
import Accordion from 'react-bootstrap/Accordion';

interface ExpenseItem {
    id: number;
    label: string;
    cost: number;
}

const CommuteCalculator: React.FC = () => {
    const [distance, setDistance] = useState(30);
    const [mpg, setMpg] = useState(25);
    const [gasPrice, setGasPrice] = useState(4.75);
    const [daysPerWeek, setDaysPerWeek] = useState(5);
    const [expenses, setExpenses] = useState<ExpenseItem[]>([]);

    const dailyMiles = distance * 2;
    const gallonsUsed = dailyMiles / mpg;
    const fuelCost = gallonsUsed * gasPrice;

    const formatCurrency = (value: number) =>
        value.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 2,
        });

    const handleExpenseChange = (id: number, key: 'label' | 'cost', value: string) => {
        setExpenses(prev =>
            prev.map(e =>
                e.id === id ? { ...e, [key]: key === 'cost' ? parseFloat(value) || 0 : value } : e
            )
        );
    };

    const addExpense = () => {
        setExpenses(prev => [...prev, { id: Date.now(), label: '', cost: 0 }]);
    };

    const removeExpense = (id: number) => {
        setExpenses(prev => prev.filter(e => e.id !== id));
    };

    return (
        <div className="container mt-5">
            <h2 className="mb-4">🚗 Daily Commute Calculator</h2>
            <form>
                <div className="mb-3">
                    <label className="form-label">One-way Distance (miles)</label>
                    <input
                        type="number"
                        className="form-control"
                        value={distance}
                        onChange={(e) => setDistance(Number(e.target.value))}
                        min={0}
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Vehicle MPG</label>
                    <input
                        type="number"
                        className="form-control"
                        value={mpg}
                        onChange={(e) => setMpg(Number(e.target.value))}
                        min={1}
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Gas Price ($/gallon)</label>
                    <input
                        type="number"
                        step="0.01"
                        className="form-control"
                        value={gasPrice}
                        onChange={(e) => setGasPrice(Number(e.target.value))}
                        min={0}
                    />
                </div>
                <div className="mb-4">
                    <label className="form-label">Commute Days per Week</label>
                    <input
                        type="number"
                        className="form-control"
                        value={daysPerWeek}
                        onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                        min={0}
                        max={7}
                    />
                </div>

                <hr />
                <h4 className="mb-3">Additional Daily Expenses</h4>
                {expenses.map((expense) => (
                    <div className="row mb-2" key={expense.id}>
                        <div className="col-md-5">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Label (e.g., Parking)"
                                value={expense.label}
                                onChange={(e) => handleExpenseChange(expense.id, 'label', e.target.value)}
                            />
                        </div>
                        <div className="col-md-4">
                            <input
                                type="number"
                                step="0.01"
                                className="form-control"
                                placeholder="Cost"
                                value={expense.cost}
                                onChange={(e) => handleExpenseChange(expense.id, 'cost', e.target.value)}
                            />
                        </div>
                        <div className="col-md-3 d-flex align-items-center">

                            <button
                                type="button"
                                className="btn btn-outline-danger"
                                onClick={() => removeExpense(expense.id)}
                            >
                                Remove
                            </button>

                        </div>
                    </div>
                ))}
                <button type="button" className="btn btn-outline-primary mb-4" onClick={addExpense}>
                    ➕ Add Expense
                </button>
            </form>

            <hr />
            <h4 className="mb-3">Estimated Commute Costs</h4>
            <Accordion defaultActiveKey={[]} alwaysOpen>
                {[
                    { label: 'Daily', factor: 1 },
                    { label: 'Weekly', factor: daysPerWeek },
                    { label: 'Monthly', factor: daysPerWeek * 4 },
                    { label: 'Yearly', factor: daysPerWeek * 52 },
                ].map(({ label, factor }, index) => {
                    const fuel = fuelCost * factor;
                    const extras = expenses.map((e) => ({
                        ...e,
                        total: (e.cost || 0) * factor,
                    }));
                    const total = fuel + extras.reduce((sum, e) => sum + e.total, 0);

                    return (
                        <Accordion.Item eventKey={index.toString()} key={label}>
                            <Accordion.Header>
                                {label}: {formatCurrency(total)}
                            </Accordion.Header>
                            <Accordion.Body>
                                <ul className="list-group">
                                    <li className="list-group-item d-flex justify-content-between">
                                        <span>Fuel</span>
                                        <span>{formatCurrency(fuel)}</span>
                                    </li>
                                    {extras.map((e, i) => (
                                        <li
                                            key={`${e.label}-${i}`}
                                            className="list-group-item d-flex justify-content-between"
                                        >
                                            <span>{e.label || `Extra ${i + 1}`}</span>
                                            <span>{formatCurrency(e.total)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </Accordion.Body>
                        </Accordion.Item>
                    );
                })}
            </Accordion>
        </div>
    );
};

export default CommuteCalculator;

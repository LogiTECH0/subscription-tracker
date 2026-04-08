import React, { useState } from "react";
import type { Subscription } from "../types/subscription";

interface AddSubscriptionModalProps {
    onAddSubscription: (subscription: Omit<Subscription, 'id'>) => void;
    onClose: () => void;
}

export default function AddSubscriptionModal({ onAddSubscription, onClose }: AddSubscriptionModalProps) {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [currency, setCurrency] = useState<"USD" | "EUR" | "UAH">("USD");
    const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
    const [category, setCategory] = useState<"entertainment" | "tools" | "education" | "other">("entertainment");
    const getNextMonthDate = () => {
        const date = new Date();
        date.setMonth(date.getMonth() + 1);
        return date.toDateString();
    };
    const getNextYearDate = () => {
        const date = new Date();
        date.setFullYear(date.getFullYear() + 1);
        return date.toDateString();
    };
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newSubscription: Omit<Subscription, 'id'> = {
            name,
            price: parseFloat(price),
            currency,
            billingCycle,
            nextPaymentDate: billingCycle === "monthly" ? getNextMonthDate() : getNextYearDate(),
            category,
        };
        onAddSubscription(newSubscription);
        setName("");
        setPrice("");
        setCurrency("USD");
        setBillingCycle("monthly");
        setCategory("entertainment");
        onClose();
    }
    return (
        <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={onClose}>×</button>
            <h2>Add New Subscription</h2>
            <form className="add" onSubmit={handleSubmit}>
                <p>Name: <input className="form-input" type="text" value={name} onChange={(e) => setName(e.target.value)} /></p>
                <p>Price: <input className="form-input" capture type="number" value={price} onChange={(e) => setPrice(e.target.value)} /></p>
                <p>Currency:
                    <select value={currency} onChange={(e) => setCurrency(e.target.value as "USD" | "EUR" | "UAH")}>
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                        <option value="UAH">UAH</option>
                    </select>
                </p>
                <p>Billing Cycle:
                    <select value={billingCycle} onChange={(e) => setBillingCycle(e.target.value as "monthly" | "yearly")}>
                        <option value="monthly">monthly</option>
                        <option value="yearly">yearly</option>
                    </select>
                </p>
                <p>Next Payment Date: {billingCycle === "monthly" ? getNextMonthDate() : getNextYearDate()}</p>
                <p>Category:
                    <select value={category} onChange={(e) => setCategory(e.target.value as "entertainment" | "tools" | "education" | "other")}>
                        <option value="entertainment">entertainment</option>
                        <option value="tools">tools</option>
                        <option value="education">education</option>
                        <option value="other">other</option>
                    </select>
                </p>
                <button type="submit">Add</button>
            </form>
        </div>
    )
}
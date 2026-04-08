import type { Subscription } from "../types/subscription"

interface SubscriptionCardProps extends Subscription {
    onDelete: (id: string) => void;
}

export default function SubscriptionCard({ id, name, price, currency, billingCycle, nextPaymentDate, category, onDelete }: SubscriptionCardProps) {
    return (
        <div className="card" key={id}>
            <h3>{name}</h3>
            <p>Price: {price} {currency}</p>
            <p>Billing Cycle: {billingCycle}</p>
            <p>Next Payment Date: {nextPaymentDate}</p>
            <p>Category: {category}</p>
            <button className="delete-button" type="button" onClick={() => onDelete(id)}>
                Cancel Subscription
            </button>
        </div>
    )
}
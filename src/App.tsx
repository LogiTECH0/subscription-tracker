import { useState, useEffect } from 'react'
import './App.css'
import StatsPanel from './components/StatsPanel'
import AddSubscriptionModal from './components/AddSubscriptionModal'
import type { Subscription } from './types/subscription'

function App() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('subscriptions');
    if (stored) {
      setSubscriptions(JSON.parse(stored));
    } else {
      setSubscriptions([]);
    }
  }, []);

  useEffect(() => {
    if (subscriptions.length > 0) {
      localStorage.setItem('subscriptions', JSON.stringify(subscriptions));
    }
  }, [subscriptions]);

  const addSubscription = (newSub: Omit<Subscription, 'id'>) => {
    const subscription: Subscription = {
      ...newSub,
      id: Date.now().toString(),
    };
    setSubscriptions([...subscriptions, subscription]);
  };

  const deleteSubscription = (id: string) => {
    setSubscriptions((current) => current.filter((sub) => sub.id !== id));
  };

  return (
    <div className="App">
      <button onClick={() => setShowModal(prev => !prev)}>Add Subscription</button>
      {showModal && (
        <div className="modal-backdrop" onClick={() => setShowModal(false)}>
          <AddSubscriptionModal onAddSubscription={addSubscription} onClose={() => setShowModal(false)} />
        </div>
      )}
      <StatsPanel subscriptions={subscriptions} onDeleteSubscription={deleteSubscription} />
    </div>
  )
}

export default App

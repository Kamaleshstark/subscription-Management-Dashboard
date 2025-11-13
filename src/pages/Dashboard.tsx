import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CreditCard, CheckCircle, AlertCircle } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { api } from '../lib/api';
import { Subscription } from '../lib/supabase';
import { useAuthStore } from '../store/authStore';

export function Dashboard() {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [loading, setLoading] = useState(true);
  const { profile } = useAuthStore();

  useEffect(() => {
    loadSubscription();
  }, []);

  const loadSubscription = async () => {
    try {
      const data = await api.getMySubscription();
      setSubscription(data);
    } catch (err) {
      console.error('Failed to load subscription:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getDaysRemaining = (endDate: string) => {
    const days = Math.ceil((new Date(endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {profile?.name}!</h1>
          <p className="text-gray-600 mt-2">Manage your subscription and account</p>
        </div>

        {!subscription ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <AlertCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No Active Subscription</h2>
            <p className="text-gray-600 mb-6">
              You don't have an active subscription yet. Choose a plan to get started!
            </p>
            <Link
              to="/plans"
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 font-medium"
            >
              View Plans
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <CreditCard className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Current Plan</h2>
                  <p className="text-gray-600">Your active subscription</p>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-4">
                <div className="mb-4">
                  <p className="text-3xl font-bold text-gray-900">{subscription.plan?.name}</p>
                  <p className="text-gray-600 mt-1">
                    ${subscription.plan?.price}/month
                  </p>
                </div>
                <div className="flex items-center text-green-600 mb-4">
                  <CheckCircle className="h-5 w-5 mr-2" />
                  <span className="font-medium">Active Subscription</span>
                </div>
                <div className="space-y-2">
                  {subscription.plan?.features.map((feature, index) => (
                    <div key={index} className="flex items-center text-gray-700">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-full mr-4">
                  <Calendar className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Subscription Details</h2>
                  <p className="text-gray-600">Billing information</p>
                </div>
              </div>
              <div className="border-t border-gray-200 pt-4 space-y-4">
                <div>
                  <p className="text-sm text-gray-600">Start Date</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formatDate(subscription.start_date)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Renewal Date</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {formatDate(subscription.end_date)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Days Remaining</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {getDaysRemaining(subscription.end_date)} days
                  </p>
                </div>
                <Link
                  to="/plans"
                  className="block w-full text-center bg-gray-100 text-gray-900 px-4 py-2 rounded-md hover:bg-gray-200 font-medium mt-6"
                >
                  Change Plan
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

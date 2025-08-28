import { useState } from 'react';
import { Mail, Phone, Users, Folder, Terminal, Settings, BookOpen, Link, MessageSquare } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('email');

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left Sidebar */}
      <div className="w-64 bg-white border-r p-4">
        <div className="mb-8">
          <h1 className="text-xl font-bold text-gray-800">SmallBigLead</h1>
        </div>

        <nav className="space-y-6">
          <div>
            <h2 className="text-sm font-medium text-gray-500 mb-2">ENRICH</h2>
            <ul className="space-y-2">
              <NavItem icon={<Mail size={16} />} text="Work email" />
              <NavItem icon={<Phone size={16} />} text="Phone number" />
              <NavItem icon={<Users size={16} />} text="Single lookup" />
              <NavItem icon={<Folder size={16} />} text="File enrichment" />
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-medium text-gray-500 mb-2">CONNECTION</h2>
            <ul className="space-y-2">
              <NavItem icon={<Terminal size={16} />} text="API" />
              <NavItem icon={<Link size={16} />} text="Integrations" />
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-medium text-gray-500 mb-2">ACCOUNT</h2>
            <ul className="space-y-2">
              <NavItem icon={<Settings size={16} />} text="Subscription" />
              <NavItem icon={<BookOpen size={16} />} text="Billing" />
              <NavItem icon={<Users size={16} />} text="Profile & settings" />
              <div className="mt-4 p-2 bg-gray-100 rounded">
                <span className="text-sm">1500 credits left</span>
              </div>
            </ul>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold mb-8">HI Saikat, any contact to enrich today?</h1>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <FeatureCard
              icon={<Users size={20} />}
              title="Set your workspaces"
              description="Organize your enrichment per customer or team member."
            />
            <FeatureCard
              icon={<Folder size={20} />}
              title="Enrich a lead list"
              description="Find emails and/or mobile phone numbers from a CSV/Excel leads list."
            />
            <FeatureCard
              icon={<Terminal size={20} />}
              title="Use SmallBigLead API"
              description="Plug SmallBigLead's API to your current workflow."
            />
          </div>

          {/* Recent Activity Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ActivityPanel title="Latest individual lookups" items={['Contact', 'Infos', 'Name', 'Stats']} />
            <ActivityPanel title="Latest bulk files" items={['Linkers', 'Links']} />
            <ActivityPanel title="Latest API calls" items={['Linkers', 'Links']} />
          </div>
        </div>
      </div>

      {/* Chat Button */}
      <button className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg">
        <MessageSquare size={20} />
      </button>
    </div>
  );
}

// Reusable Components
const NavItem = ({ icon, text }) => (
  <li className="flex items-center space-x-2 p-2 text-gray-700 hover:bg-gray-100 rounded cursor-pointer">
    {icon}
    <span className="text-sm">{text}</span>
  </li>
);

const FeatureCard = ({ icon, title, description }) => (
  <div className="bg-white p-6 rounded-lg border border-gray-600 hover:shadow-md transition-shadow">
    <div className="flex items-center mb-4">
      <div className="p-2 bg-grey-100 rounded-lg mr-3">{icon}</div>
      <h3 className="font-semibold">{title}</h3>
    </div>
    <p className="text-gray-600 text-sm">{description}</p>
  </div>
);

const ActivityPanel = ({ title, items }) => (
  <div className="bg-white p-6 rounded-lg border border-gray-200">
    <div className="flex justify-between items-center mb-4">
      <h3 className="font-semibold">{title}</h3>
      <button className="text-blue-600 text-sm hover:underline">See all</button>
    </div>
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li key={index} className="text-gray-600 text-sm p-2 hover:bg-gray-50 rounded">
          {item}
        </li>
      ))}
    </ul>
  </div>
);
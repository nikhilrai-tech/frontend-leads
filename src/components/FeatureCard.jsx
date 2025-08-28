export default function FeatureCard({ icon, title, description, bgColor }) {
  return (
    <div className={`${bgColor} border border-gray-600 rounded-lg p-4`}>
      <div className="mb-3">{icon}</div>
      <h3 className="font-medium mb-1">{title}</h3>
      <p className="text-xs text-gray-600">{description}</p>
    </div>
  )
}


export default function ActionSuggestion({ action }) {
  if (!action) return null

  return (
    <div className="bg-accent bg-opacity-10 border border-accent rounded-lg p-lg mb-lg">
      <div className="flex items-start gap-md">
        <span className="text-2xl">💡</span>
        <div className="flex-1">
          <h3 className="text-md font-semibold text-primary mb-sm">
            微行动建议
          </h3>
          <p className="text-md text-primary leading-relaxed">
            {action}
          </p>
        </div>
      </div>
    </div>
  )
}
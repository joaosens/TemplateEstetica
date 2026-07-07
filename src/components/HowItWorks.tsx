// src/components/HowItWorks.tsx
type HowItWorksProps = {
  config: {
    title: string;
    steps: Array<{ number: string; description: string }>;
  };
};

export default function HowItWorks({ config }: HowItWorksProps) {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-10 text-center">{config.title}</h2>

        <ol className="space-y-12 text-lg">
          {config.steps.map((step, i) => (
            <li key={i} className="flex items-start gap-6">
              {/* círculo com número */}
              <div className="flex-shrink-0 h-10 w-10 border-2 border-rose-600
                           rounded-full flex items-center justify-center
                           text-rose-600 font-medium">
                {step.number}
              </div>
              <p className="text-gray-800 leading-relaxed max-w-xl">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
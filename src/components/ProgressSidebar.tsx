import { CheckCircle, Circle } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const ProgressSidebar = () => {
  const location = useLocation();
  
  const steps = [
    { name: 'Browse Products', path: '/', completed: true },
    { name: 'View Details', path: '/product', completed: location.pathname.includes('/product') },
    { name: 'Add to Cart', completed: false },
    { name: 'Checkout', completed: false },
    { name: 'Order Complete', completed: false }
  ];

  return (
    <div className="hidden xl:block fixed right-8 top-1/2 -translate-y-1/2 z-40">
      <div className="bg-card border border-border rounded-lg p-6 shadow-lg w-64">
        <h3 className="text-sm font-bold mb-4 text-card-foreground">Shopping Progress</h3>
        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={step.name} className="flex items-start gap-3">
              {step.completed ? (
                <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              ) : (
                <Circle className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
              )}
              <div>
                <p className={`text-sm font-medium ${step.completed ? 'text-primary' : 'text-muted-foreground'}`}>
                  {step.name}
                </p>
                {index < steps.length - 1 && (
                  <div className="w-px h-4 bg-border ml-2 mt-1" />
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-xs text-muted-foreground">
            Premium Shopping Experience
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProgressSidebar;

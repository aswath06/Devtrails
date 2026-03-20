export default function LoadingSkeleton({ type = 'card', count = 1 }) {
  const skeletons = Array.from({ length: count }, (_, i) => i);

  if (type === 'card') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skeletons.map((i) => (
          <div key={i} className="glass-card-static space-y-4">
            <div className="flex justify-between items-start">
              <div className="space-y-2 flex-1">
                <div className="skeleton h-4 w-24" />
                <div className="skeleton h-8 w-32" />
              </div>
              <div className="skeleton h-12 w-12 rounded-xl" />
            </div>
            <div className="skeleton h-3 w-20" />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'chart') {
    return (
      <div className="glass-card-static space-y-4">
        <div className="skeleton h-6 w-40" />
        <div className="skeleton h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (type === 'timeline') {
    return (
      <div className="space-y-6">
        {skeletons.map((i) => (
          <div key={i} className="flex gap-4 pl-14">
            <div className="glass-card-static w-full space-y-3">
              <div className="flex items-center gap-2">
                <div className="skeleton h-10 w-10 rounded-lg" />
                <div className="space-y-1 flex-1">
                  <div className="skeleton h-4 w-32" />
                  <div className="skeleton h-3 w-full" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'list') {
    return (
      <div className="space-y-3">
        {skeletons.map((i) => (
          <div key={i} className="glass-card-static flex items-center gap-4">
            <div className="skeleton h-10 w-10 rounded-lg" />
            <div className="space-y-2 flex-1">
              <div className="skeleton h-4 w-3/4" />
              <div className="skeleton h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return null;
}

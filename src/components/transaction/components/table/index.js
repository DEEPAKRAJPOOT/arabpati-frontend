const Table = ({ controls = [], data = [] }) => {
  const itemCount = controls.length;

  // Function to determine the class based on status
  const getStatusClass = (status) => {
    switch (status) {
      case 'Pending':
        return 'text-orange-500';
      case 'Success':
        return 'text-green-500'; 
      case 'Reject':
        return 'text-red-500'; 
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="bg-[rgb(var(--lb-blue-900))] rounded">
      <div className={`flex space-x-${itemCount}`}>
        {controls.map((item) => (
          <div key={item.label} className="flex-1 text-[rgb(var(--lb-blue-200))] font-bold text-[14px] pt-2 p-3">
            {item.label}
          </div>
        ))}
      </div>
      <div>
        {data.map((valueItem, index) => {
          return (
            <div key={index} className={`flex space-x-${itemCount}`}>
              {controls.map((item) => {
                const value = valueItem?.[item?.value];
                return (
                  <div key={item.label} className={`flex-1 p-3  text-sm ${item?.value === 'status' ? getStatusClass(value) : 'text-slate-50'}`}>
                    {value}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Table;

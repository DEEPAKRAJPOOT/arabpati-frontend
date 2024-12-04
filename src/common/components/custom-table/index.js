const CustomTableCard = ({ controls = [], data = [] }) => {
  const itemCount = controls.length;
  return (
    <div className="bg-[rgb(var(--lb-blue-900))] rounded w-[94vw] overflow-x-auto sm:w-auto">
      <div className={`flex space-x-${itemCount} w-max sm:w-auto`}>
        {controls.map((item) => (
          <div
            key={item.label}
            className="flex-1 text-white text-[14px] pt-2 p-3"
          >
            {item.label}
          </div>
        ))}
      </div>
      <div className="w-max sm:w-auto">
        {data.map((valueItem, index) => {
          return (
            <div
              key={index}
              className={`flex space-x-${itemCount} odd:bg-[hsl(var(--side-bar-card))]`}
            >
              {controls.map((item) => (
                <div
                  key={item.label}
                  className="flex-1 p-3 text-slate-50 text-sm"
                >
                  {valueItem?.[item?.value]}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default CustomTableCard;

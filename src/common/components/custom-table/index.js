const CustomTableCard = ({ controls = [], data = [] }) => {
    const itemCount = controls.length;
    return <div className="bg-[hsl(var(--header))] rounded">
        <div className={`flex space-x-${itemCount}`}>
            {controls.map((item) =>
                <div key={item.label} className="flex-1 text-white p-4">{item.label}</div>
            )}
        </div>
        <div>
            {data.map((valueItem, index) => {
                return <div key={index} className={`flex space-x-${itemCount}`}>
                    {controls.map((item) =>
                        <div key={item.label} className="flex-1 p-4">{valueItem?.[item?.value]}</div>
                    )}
                </div>;
            })}
        </div>
    </div>;
};
export default CustomTableCard;
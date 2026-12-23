import React, { ReactNode } from 'react';

interface StyledContainerProps {
  children: ReactNode; // This will allow any valid React child (text, element, component, etc.)
}

const StyledBgContainer: React.FC<StyledContainerProps> = ({ children }) => {
  return (
    <div className="rounded-lg border border-[#ffebe0] bg-[#fff6f1] p-2 px-4 py-3 text-center my-3 mx-3  md:mx-6 md:my-8 items-center">
      {children}
    </div>
  );
};

export default StyledBgContainer;

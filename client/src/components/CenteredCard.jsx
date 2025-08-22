// src/components/CenteredCard.jsx
export default function CenteredCard({ children }) {
  return (
    <div className="flex justify-center items-start min-h-[70vh]">
      <div className="bg-white p-6 rounded-xl shadow max-w-3xl w-full">
        {children}
      </div>
    </div>
  );
}

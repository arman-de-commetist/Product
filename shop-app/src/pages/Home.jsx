export default function Products() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat p-8"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1920&q=80')`,
      }}
    >
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl shadow-lg p-6">
        <h1 className="text-4xl font-bold text-center text-orange-600 mb-10">
          🍱 Меню ресторана
        </h1>
      </div>
    </div>
  );
}

const menu = [
    { name: "Espresso", price: "60 บาท" },
    { name: "Latte", price: "75 บาท" },
    { name: "Mocha", price: "80 บาท" },
    { name: "Pink Milk", price: "65 บาท" },
]

export default function Menu() {
    return (
        <section className="py-10 bg-pink-50">
            <h2 className="text-2xl font-bold text-center text-pink-600 mb-6">
                เมนูแนะนำ
            </h2>

            <div className="grid md:grid-cols-4 gap-4 max-w-4xl mx-auto px-4">
                {menu.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white rounded-xl shadow-md p-4 text-center hover:scale-105 transition"
                    >
                        <h3 className="font-semibold">{item.name}</h3>
                        <p className="text-pink-500">{item.price}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
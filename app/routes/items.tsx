import { supabase } from "~/utils/supabase";
import type { Route } from "./+types/items";
import { Link } from "react-router";


export async function loader() {
    const { data, error } = await supabase.from("items").select("*");
    if (error) {
        return { error: error.message };
    }
    return { items: data, error }
}


const items = ({ loaderData: { items, error } }: Route.ComponentProps) => {
    console.log(items)

    return (
        <div className="max-w-2xl mx-auto mt-10">
            <h2 className="text-2xl font-bold text-indigo-600 mb-6 text-center">List of Items</h2>

            {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">
                    {error}
                </div>
            )}

            {items!.length < 1 ? (
                <p className="text-gray-500 text-center">No hay datos</p>
            ) : (
                <ul className="grid gap-4">
                    {items!.map((item) => (

                        <li key={item.id} className="bg-white shadow-md rounded-xl p-5 hover:shadow-lg transition-shadow">
                            <Link to={`items/${item.id}`} key={item.title}>
                                <span className="block text-lg font-semibold text-indigo-600">{item.title}</span>
                                <p className="text-gray-600 mt-2">{item.description}</p>
                            </Link>
                        </li>

                    ))}
                </ul>
            )}
        </div>

    )
}

export default items
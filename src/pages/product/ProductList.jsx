import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { deleteProduct } from "../../context/product/productSlice"

function ProductList() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [status, setStatus] = useState("All");

    const products = useSelector(
        (state) => state.products
    );

    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (confirmDelete) {
            dispatch(deleteProduct(id));
        }
    };

    const categories = [
        ...new Set(
        products.map((product) => product.category)
        ),
    ];
    
    const filteredProducts = products.filter((product) => {
        const searchText = search.toLowerCase();

        const matchesSearch =
        product.name.toLowerCase().includes(searchText) ||
        product.category.toLowerCase().includes(searchText);

        const matchesCategory =
        category === "All" ||
        product.category === category;

        const matchesStatus =
        status === "All" ||
        product.status === status;

        return (
            matchesSearch &&
            matchesCategory &&
            matchesStatus
        );
    });

    const [currentPage, setCurrentPage] = useState(1);

    const productsPerPage = 5;

    const totalPages = Math.ceil(
        filteredProducts.length / productsPerPage
    );

    // Get products for current page
    const startIndex =
        (currentPage - 1) * productsPerPage;

    const currentProducts = filteredProducts.slice(
        startIndex,
        startIndex + productsPerPage
    );

    // Reset page when search/filter changes
    useEffect(() => {
        setCurrentPage(1);
    }, [search, category, status]);

  return (
    <section className="section-wrap">
        <div className="section-wrap-header">
            <h2>Products</h2>
            <div>
                <select
                    value={category}
                    onChange={(e) =>
                    setCategory(e.target.value)
                    }
                >
                    <option value="All">
                    All Categories
                    </option>

                    {categories.map((category) => (
                    <option
                        key={category}
                        value={category}
                    >
                        {category}
                    </option>
                    ))}
                </select>&nbsp;
                <select
                    value={status}
                    onChange={(e) =>
                    setStatus(e.target.value)
                    }
                >
                    <option value="All">
                    All Status
                    </option>

                    <option value="Active">
                    Active
                    </option>

                    <option value="Inactive">
                    Inactive
                    </option>
                </select>&nbsp;
                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />&nbsp;
                <button onClick={() => navigate("/products/add")}>
                    Add Product
                </button>
            </div>
        </div>
        <table>
            <thead>
            <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Category</th>
                <th align="center">Price</th>
                <th align="center">Stock</th>
                <th align="center">Status</th>
                <th align="center">Actions</th>
            </tr>
            </thead>
            <tbody>
                {currentProducts.length > 0 ? (
                    currentProducts.map((product) => (
                        <tr key={product.id}>
                            <td>{product.id}</td>
                            <td>{product.name}</td>
                            <td>{product.category}</td>
                            <td align="center">₹{product.price}</td>
                            <td align="center">{product.stock}</td>
                            <td align="center">{product.status}</td>
                            <td align="center">
                                <button className="btn-icon" onClick={() => navigate(`/products/edit/${product.id}`)}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="#f2f3a2" strokeLinecap="round" strokeLinejoin="round" height="24" width="24">
                                        <path d="M7 7H6a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1" strokeWidth="2"></path><path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97L9 12v3h3l8.385 -8.415z" strokeWidth="2"></path><path d="m16 5 3 3" strokeWidth="2"></path>
                                    </svg>
                                </button>&nbsp;
                                <button className="btn-icon"
                                    onClick={() =>
                                        handleDelete(product.id)
                                    }
                                    >
                                    <svg viewBox="0 0 30 30" width="30px" height="30px"><path d="M 14.984375 2.4863281 A 1.0001 1.0001 0 0 0 14 3.5 L 14 4 L 8.5 4 A 1.0001 1.0001 0 0 0 7.4863281 5 L 6 5 A 1.0001 1.0001 0 1 0 6 7 L 24 7 A 1.0001 1.0001 0 1 0 24 5 L 22.513672 5 A 1.0001 1.0001 0 0 0 21.5 4 L 16 4 L 16 3.5 A 1.0001 1.0001 0 0 0 14.984375 2.4863281 z M 6 9 L 7.7929688 24.234375 C 7.9109687 25.241375 8.7633438 26 9.7773438 26 L 20.222656 26 C 21.236656 26 22.088031 25.241375 22.207031 24.234375 L 24 9 L 6 9 z" fill="#bd2d2d" /></svg>
                                </button>
                            </td>
                        </tr>
                    ))
                    ) : (
                    <tr>
                        <td colSpan="7" align="center">
                            No products found.
                        </td>
                    </tr>
                )}
            </tbody>
        </table>
        {totalPages > 1 && (
            <div className="pagination">
                <button
                    onClick={() =>
                    setCurrentPage(currentPage - 1)
                    }
                    disabled={currentPage === 1}
                >
                    Previous
                </button>
                {Array.from(
                    { length: totalPages },
                    (_, index) => (
                    <button
                        key={index + 1}
                        onClick={() =>
                        setCurrentPage(index + 1)
                        }
                    >
                        {index + 1}
                    </button>
                    )
                )}
                <button
                    onClick={() =>
                    setCurrentPage(currentPage + 1)
                    }
                    disabled={
                    currentPage === totalPages
                    }
                >
                    Next
                </button>
            </div>
        )}
    </section>
  );
}

export default ProductList;
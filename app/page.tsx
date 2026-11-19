import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

function formatPrice(price: { toString(): string }) {
  return `$${Number(price.toString()).toFixed(2)}`;
}

export default async function HomePage() {
  let users: Awaited<ReturnType<typeof prisma.user.findMany>> = [];
  let products: Awaited<ReturnType<typeof prisma.product.findMany>> = [];
  let dbError = "";

  try {
    [users, products] = await Promise.all([
      prisma.user.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.product.findMany({ orderBy: { createdAt: "desc" } }),
    ]);
  } catch (error) {
    console.error("Database query failed:", error);
    dbError = "Could not connect to the database. Check your DATABASE_URL and run the database setup steps.";
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/"> <span className="brand-mark">S</span> Supabase Demo</a>
        <span className="stack-label">Next.js · Prisma · PostgreSQL</span>
      </header>

      <section className="hero">
        <p className="eyebrow">FULL-STACK STARTER</p>
        <h1>Users & products</h1>
        <p className="hero-copy">
          A simple Next.js application reading relational data from Supabase PostgreSQL through Prisma ORM.
        </p>
        <div className="stats">
          <div className="stat-card"><span>Users</span><strong>{users.length}</strong></div>
          <div className="stat-card"><span>Products</span><strong>{products.length}</strong></div>
          <div className="stat-card"><span>Database</span><strong className="connected">PostgreSQL</strong></div>
        </div>
      </section>

      {dbError && <div className="error-banner">{dbError}</div>}

      <section className="content-grid">
        <div className="panel">
          <div className="panel-heading">
            <div><p className="eyebrow">PEOPLE</p><h2>User list</h2></div>
            <span className="count">{users.length} records</span>
          </div>
          {users.length === 0 ? (
            <div className="empty-state"><span className="empty-icon">👤</span><strong>No users yet</strong><p>Add sample records using the seed command.</p></div>
          ) : (
            <div className="table-wrap"><table><thead><tr><th>Name</th><th>Email</th></tr></thead><tbody>
              {users.map((user) => <tr key={user.id}><td><div className="person"><span className="avatar">{user.name.slice(0, 1).toUpperCase()}</span><strong>{user.name}</strong></div></td><td className="muted">{user.email}</td></tr>)}
            </tbody></table></div>
          )}
        </div>

        <div className="panel">
          <div className="panel-heading">
            <div><p className="eyebrow">CATALOG</p><h2>Product list</h2></div>
            <span className="count">{products.length} records</span>
          </div>
          {products.length === 0 ? (
            <div className="empty-state"><span className="empty-icon">📦</span><strong>No products yet</strong><p>Add sample records using the seed command.</p></div>
          ) : (
            <div className="product-list">
              {products.map((product) => (
                <article className="product-row" key={product.id}>
                  <div className="product-icon">▦</div>
                  <div className="product-info"><strong>{product.name}</strong><p>{product.description || "No description provided"}</p></div>
                  <strong className="price">{formatPrice(product.price)}</strong>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <footer>Demo application · Data is loaded on the server using Prisma</footer>
    </main>
  );
}

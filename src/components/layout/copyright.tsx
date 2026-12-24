export default async function Copyright() {
  "use cache";

  const year = new Date().getFullYear();

  return <p>© {year} Dario Turin</p>;
}
export default async function Services({ searchParams }: { searchParams: Promise<{ id: string }> }) {
    const { id } = await searchParams;

    return (
      <div>
        This is the product page for product {id}.
      </div>
    );
}
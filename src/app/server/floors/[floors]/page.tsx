export default async function Services({ params }: { params: Promise<{ floors: string }> }) {
    const { floors } = await params;

    return (
      <div>
        This is the product page for product {floors}.
      </div>
    );
}
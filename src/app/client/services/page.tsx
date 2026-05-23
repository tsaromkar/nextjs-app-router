'use client';
import {useSearchParams} from 'next/navigation';

export default function Services() {
    const searchParams = useSearchParams();
    const id = searchParams.get('id');

    return (
      <div>
        This is the product page for product {id}.
      </div>
    );
}
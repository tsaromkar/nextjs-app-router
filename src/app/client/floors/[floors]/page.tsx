'use client';
import {useParams} from 'next/navigation';

export default function Floors() {
    const params = useParams();

    return (
      <div>
        This is the product page for product {params.floors}.
      </div>
    );
}
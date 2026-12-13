import {useEffect} from 'react';
import {applySEO, SEOOptions} from '../utils/seo';

export function useSEO(options: SEOOptions): void {
  useEffect(() => {
    applySEO(options);
  }, [options.title, options.description, options.path, options.jsonLd]);
}

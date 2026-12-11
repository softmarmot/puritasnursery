import { mount } from 'svelte';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/inter';
import './app.css';
import CatalogPage from './CatalogPage.svelte';

mount(CatalogPage, { target: document.getElementById('app') });

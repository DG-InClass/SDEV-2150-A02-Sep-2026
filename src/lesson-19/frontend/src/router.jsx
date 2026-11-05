// frontend/src/router.jsx
import App from './App';
import ResourceDirectoryPage from './pages/ResourceDirectoryPage';
import AdminPage from './pages/AdminPage';

import { data, redirect, createBrowserRouter } from 'react-router';

const API_BASE_URL = 'http://localhost:3000';

// 📍 The base URL needs to be above this call
export const router = createBrowserRouter([
    {
        path: '/', // (root-relative) path
        element: <App />,
        children: [
            {
                index: true, // default for the parent path
                element: <ResourceDirectoryPage />,
                loader: resourceDirectoryLoader,
            },
            {
                path: 'admin',      // matches the URL  /admin
                element: <AdminPage />,
                loader: adminLoader,
                action: adminAction,
            },
            {
                path: 'admin/:resourceId', // the URL   /admin/tutoring
                element: <AdminPage />,
                loader: adminLoader,
                action: adminAction,
            },
        ],
    },
]);

//#region Actions - to PUT/POST/PATCH/DELETE data
export async function adminAction({ request, params }) {
    const formData = await request.formData();

    const payload = {
        title: formData.get('title'),
        category: formData.get('category'),
        summary: formData.get('summary'),
        location: formData.get('location'),
        hours: formData.get('hours'),
        contact: formData.get('contact'),
        // <input name='virtual' type="checkbox | radio" />
        // The browser sends (POSTs) a checkbox value as being "on" by sending
        // a name/value pair such as 
        //      virtual=on
        // If the checkbox was unchecked, then that name/value pair
        // would not exist at all when the request goes to the web server        
        virtual: formData.get('virtual') === 'on', // Ensuring a boolean true|false
        openNow: formData.get('openNow') === 'on',
    };

    // #region Validation
    const errors = {};

    // Category needs to be one of the following: Academic, Wellness, Financial, Tech
    const validCategories = ['Academic', 'Wellness', 'Financial', 'Tech'];
    if (!validCategories.includes(payload.category)) {
        errors.category = `Invalid category. Must be one of the following:  ${validCategories.join(', ')}`;
    }
    // ...other validation....

    // Did we add any properties to errors?
    if (Object.keys(errors).length > 0) {
        return data(
            { errors, values: payload },
            { status: 400, statusText: 'bad request' }
        );
    }
    // #endregion

    const isEditing = Boolean(params.resourceId); // do I have a dynamic route?
    const url = isEditing
              ? `${API_BASE_URL}/resources/${params.resourceId}`
              : `${API_BASE_URL}/resources`;
    const method = isEditing ? 'PUT' : 'POST';
    
    const res = await fetch(url, {
        method,
        headers: {
            'Content-Type': 'application/json', // mime type
        },
        body: JSON.stringify(payload),
    });

    if (!res.ok) {
        throw new Error(`Could not ${isEditing ? 'update' : 'create'} resource`);
    }

    const savedResource = await res.json();
    return redirect(`/admin/${savedResource.id}`);
}
// #endregion

// #region Loaders - to GET data
// URL:     /
// Page:    ResourceDirectoryPage.jsx
export async function resourceDirectoryLoader() {
    const resources = await fetchResources();
    return { resources };
}

// URL:     /admin
//          /admin/:resourceId
// Page:    AdminPage.jsx
export async function adminLoader({ params }) {
    const resources = await fetchResources();

    if (!params.resourceId) {
        return {
            resources,
            resourceId: null,
            selectedResource: null,
        };
    }

    // We do have a :resourceId
    const selectedResource = await fetchResourceById(params.resourceId);

    return {
        resources,
        resourceId: params.resourceId,
        selectedResource,
    };
}
// #endregion

// #region Private data fetching functions
async function fetchResources() {
  const res = await fetch(`${API_BASE_URL}/resources`);

  if (!res.ok) {
    throw new Error(`Could not load resources: ${res.status}`);
  }

  return res.json();
}

async function fetchResourceById(resourceId) {
  const res = await fetch(`${API_BASE_URL}/resources/${resourceId}`);

  if (!res.ok) {
    throw new Error(`Could not load resource: ${res.status}`);
  }

  return res.json();
}
// #endregion
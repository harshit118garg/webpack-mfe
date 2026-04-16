import { loadRemote, registerRemotes } from '@module-federation/runtime';

export interface ModuleConfig {
  name: string;
  url: string;
  route: string;
  component: string;
}

export async function loadComponent(remoteName: string, remoteUrl: string, componentName: string) {
  try {
    registerRemotes([{
      name: remoteName,
      entry: remoteUrl,
    }]);

    const remote = `${remoteName}/${componentName}`;
    const module = await loadRemote(remote, { url: remoteUrl });
    return module.default || module[componentName];
  } catch (error) {
    console.error(`Error loading component ${componentName} from ${remoteName}:`, error);
    throw error;
  }
}

// Simulate fetching from DB API
export async function fetchModules(): Promise<ModuleConfig[]> {
  // In real app, this would be fetch('/api/modules')
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          name: 'moduleApp',
          url: 'http://localhost:3001/remoteEntry.js',
          route: '/todos',
          component: 'TodoApp',
        },
        // Add more modules here as needed
      ]);
    }, 100); // Simulate API delay
  });
}
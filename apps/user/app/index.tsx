import React from 'react';
import { SplashAnimation } from '../components/SplashAnimation';

export default function Index() {
    // Always show splash animation on app launch
    // SplashAnimation auto-redirects to /(auth) after 2 seconds
    return <SplashAnimation />;
}

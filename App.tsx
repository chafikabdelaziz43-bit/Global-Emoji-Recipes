import React, { useState, useCallback, useEffect } from 'react';
import { generateRecipe, generateRecipeImage } from './services/geminiService';
import { LanguageSelector } from './components/LanguageSelector';
import { RecipeCard } from './components/RecipeCard';
import { Loader, ErrorDisplay, WelcomeMessage } from './components/common';
import { Chatbot } from './components/Chatbot';
import { ChefHatIcon, MoonIcon, SunIcon, MessageSquareIcon } from './components/icons';

const App: React.FC = () => {
    const [dishName, setDishName] = useState<string>('');
    const [language, setLanguage] = useState<string>('English');
    const [recipe, setRecipe] = useState<string>('');
    const [recipeImage, setRecipeImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
    const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
        if (typeof window !== 'undefined' && window.matchMedia) {
            return window.matchMedia('(prefers-color-scheme: dark)').matches;
        }
        return false;
    });

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDarkMode]);

    const handleGenerateRecipe = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!dishName.trim()) {
            setError('Please enter a dish name! 🍽️');
            return;
        }
        setIsLoading(true);
        setError(null);
        setRecipe('');
        setRecipeImage(null);

        try {
            const [recipeResult, imageResult] = await Promise.all([
                generateRecipe(dishName, language),
                generateRecipeImage(dishName)
            ]);

            if (recipeResult.toLowerCase().startsWith('error:')) {
                setError(recipeResult);
            } else {
                setRecipe(recipeResult);
            }

            if (imageResult) {
                setRecipeImage(imageResult);
            }
        } catch (e: unknown) {
            const errorMessage = e instanceof Error ? e.message : 'An unexpected error occurred.';
            setError(`Failed to generate recipe. ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    }, [dishName, language]);

    const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

    return (
        <>
            <div className="min-h-screen w-full flex flex-col items-center p-4 sm:p-6 lg:p-8 transition-colors duration-300">
                <header className="w-full max-w-4xl flex justify-between items-center mb-6">
                    <div className="flex items-center space-x-3">
                        <div className="bg-white/80 dark:bg-slate-800/80 p-2 rounded-full shadow-md">
                            <ChefHatIcon className="h-8 w-8 text-orange-500" />
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                            Global Emoji Recipes
                        </h1>
                    </div>
                    <button
                        onClick={toggleDarkMode}
                        className="p-2 rounded-full bg-white/80 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 focus:ring-offset-orange-50 dark:focus:ring-offset-slate-900 transition-all duration-300 shadow-md"
                        aria-label="Toggle dark mode"
                    >
                        {isDarkMode ? <SunIcon className="h-6 w-6 text-yellow-400" /> : <MoonIcon className="h-6 w-6 text-slate-700" />}
                    </button>
                </header>

                <main className="w-full max-w-4xl flex-grow">
                    <div className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg border border-white/70 dark:border-slate-700/50">
                        <p className="text-center text-slate-600 dark:text-slate-300 mb-6 text-lg">
                            What culinary adventure are we embarking on today? 🌍✨
                        </p>
                        <form onSubmit={handleGenerateRecipe} className="space-y-4">
                            <div>
                                <label htmlFor="dishName" className="sr-only">Dish Name</label>
                                <input
                                    id="dishName"
                                    type="text"
                                    value={dishName}
                                    onChange={(e) => setDishName(e.target.value)}
                                    placeholder="e.g., Spicy Thai Green Curry 🌶️"
                                    className="w-full p-4 text-lg bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl shadow-sm placeholder-slate-400 dark:placeholder-slate-500 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-150 ease-in-out"
                                />
                            </div>
                            <div>
                                <label htmlFor="language" className="sr-only">Language</label>
                                <LanguageSelector
                                    selectedLanguage={language}
                                    onLanguageChange={setLanguage}
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full flex items-center justify-center gap-2 p-4 text-lg font-semibold text-white bg-orange-500 rounded-xl shadow-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-orange-300 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:scale-100"
                            >
                                {isLoading ? 'Creating Magic... ✨' : 'Generate Recipe'}
                            </button>
                        </form>
                    </div>

                    <div className="mt-8">
                        {isLoading && <Loader />}
                        {error && <ErrorDisplay message={error} />}
                        {!isLoading && !error && recipe && <RecipeCard recipe={recipe} imageUrl={recipeImage} />}
                        {!isLoading && !error && !recipe && <WelcomeMessage />}
                    </div>
                </main>
                
                <footer className="w-full max-w-4xl text-center mt-8 py-4 text-slate-500 dark:text-slate-400">
                    <p>Happy Cooking! 🥳</p>
                </footer>
            </div>

            <button
                onClick={() => setIsChatOpen(true)}
                className="fixed bottom-6 right-6 bg-orange-500 text-white p-4 rounded-full shadow-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 focus:ring-offset-orange-50 dark:focus:ring-offset-slate-900 transition-all duration-300 transform hover:scale-110"
                aria-label="Open chatbot"
            >
                <MessageSquareIcon className="h-6 w-6" />
            </button>

            <Chatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        </>
    );
};

export default App;
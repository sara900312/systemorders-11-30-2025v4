import { useState } from 'react';
import { supabaseMain, supabaseSecond } from '@/lib/supabaseClients';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function DualSupabaseConnectionTest() {
  const [mainResult, setMainResult] = useState<{ data?: unknown; error?: unknown } | null>(null);
  const [secondResult, setSecondResult] = useState<{ data?: unknown; error?: unknown } | null>(null);
  const [loading, setLoading] = useState(false);

  async function testMainConnection() {
    setLoading(true);
    try {
      const { data, error } = await supabaseMain.from('orders').select('*').limit(5);
      setMainResult({ data, error });
      console.log('Main DB test:', data, error);
    } catch (err) {
      setMainResult({ error: err });
      console.error('Main DB error:', err);
    } finally {
      setLoading(false);
    }
  }

  async function testSecondConnection() {
    setLoading(true);
    try {
      const { data, error } = await supabaseSecond.from('orders').select('*').limit(5);
      setSecondResult({ data, error });
      console.log('Second DB test:', data, error);
    } catch (err) {
      setSecondResult({ error: err });
      console.error('Second DB error:', err);
    } finally {
      setLoading(false);
    }
  }

  async function testBothConnections() {
    setLoading(true);
    try {
      const mainPromise = supabaseMain.from('orders').select('*').limit(5);
      const secondPromise = supabaseSecond.from('orders').select('*').limit(5);

      const [mainResult, secondResult] = await Promise.all([mainPromise, secondPromise]);
      
      setMainResult(mainResult);
      setSecondResult(secondResult);
      
      console.log('Main DB:', mainResult);
      console.log('Second DB:', secondResult);
    } catch (err) {
      console.error('Error testing both connections:', err);
      setMainResult({ error: err });
      setSecondResult({ error: err });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-gray-900">Dual Supabase Connection Test</h1>
          <p className="text-gray-600">Test both Supabase project connections</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Main Connection Card */}
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader>
              <CardTitle className="text-lg">Main Supabase Project</CardTitle>
              <CardDescription>First project connection test</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                onClick={testMainConnection} 
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {loading ? 'Testing...' : 'Test Main Connection'}
              </Button>
              
              {mainResult && (
                <div className="space-y-2 text-sm">
                  <div className={`p-3 rounded-md ${mainResult.error ? 'bg-red-50' : 'bg-green-50'}`}>
                    <p className={`font-semibold ${mainResult.error ? 'text-red-800' : 'text-green-800'}`}>
                      {mainResult.error ? '❌ Error' : '✅ Success'}
                    </p>
                    <pre className="mt-2 text-xs overflow-auto max-h-60">
                      {JSON.stringify(mainResult, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Second Connection Card */}
          <Card className="border-l-4 border-l-purple-500">
            <CardHeader>
              <CardTitle className="text-lg">Second Supabase Project</CardTitle>
              <CardDescription>Second project connection test</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                onClick={testSecondConnection} 
                disabled={loading}
                className="w-full bg-purple-600 hover:bg-purple-700"
              >
                {loading ? 'Testing...' : 'Test Second Connection'}
              </Button>
              
              {secondResult && (
                <div className="space-y-2 text-sm">
                  <div className={`p-3 rounded-md ${secondResult.error ? 'bg-red-50' : 'bg-green-50'}`}>
                    <p className={`font-semibold ${secondResult.error ? 'text-red-800' : 'text-green-800'}`}>
                      {secondResult.error ? '❌ Error' : '✅ Success'}
                    </p>
                    <pre className="mt-2 text-xs overflow-auto max-h-60">
                      {JSON.stringify(secondResult, null, 2)}
                    </pre>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Test Both Connections */}
        <Card className="border-t-4 border-t-green-500">
          <CardHeader>
            <CardTitle>Test Both Connections</CardTitle>
            <CardDescription>Run both queries simultaneously</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={testBothConnections} 
              disabled={loading}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              {loading ? 'Testing...' : 'Test Both Connections'}
            </Button>
          </CardContent>
        </Card>

        {/* Environment Variables Display */}
        <Card className="bg-gray-50 border-gray-300">
          <CardHeader>
            <CardTitle className="text-sm">Environment Variables Status</CardTitle>
          </CardHeader>
          <CardContent className="text-xs space-y-2 font-mono">
            <div className="flex justify-between">
              <span>Main Project URL:</span>
              <span className={import.meta.env.VITE_SUPABASE_URL ? '✅' : '❌'}>
                {import.meta.env.VITE_SUPABASE_URL ? 'Set' : 'Not set'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Main Project Key:</span>
              <span className={import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ? '✅' : '❌'}>
                {import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ? 'Set' : 'Not set'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Second Project URL:</span>
              <span className={import.meta.env.VITE_SUPABASE_URL_SECOND ? '✅' : '❌'}>
                {import.meta.env.VITE_SUPABASE_URL_SECOND ? 'Set' : 'Not set'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Second Project Key:</span>
              <span className={import.meta.env.VITE_SUPABASE_ANON_KEY_SECOND ? '✅' : '❌'}>
                {import.meta.env.VITE_SUPABASE_ANON_KEY_SECOND ? 'Set' : 'Not set'}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

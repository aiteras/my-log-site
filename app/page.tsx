import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Home() {
  return (
    <main className="p-10 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-10 text-center text-slate-800">復習：モダンな配置</h1>

      {/* grid-cols-1 (スマホ) / md:grid-cols-3 (PC) の切り替え */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="hover:shadow-xl transition-shadow">
            <CardHeader>
              <CardTitle>ステップ {i}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-6">
                これがコンポーネントの再利用です。
                同じデザインのカードを、データの数だけ並べています。
              </p>
              <Button className="w-full">詳しく見る</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
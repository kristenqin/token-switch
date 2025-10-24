import { Button, Input } from "@token-switch/ui";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">🔑</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900">Token Switch</h1>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                📝 Token管理
              </h2>

              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-4">
                  <Input placeholder="添加新Token..." className="flex-1" />
                  <Button>添加</Button>
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-white border rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">🤖</span>
                        <h3 className="font-medium">OpenAI GPT-4</h3>
                      </div>
                      <p className="text-sm text-gray-500">sk-proj-***abc123</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        编辑
                      </Button>
                      <Button variant="destructive" size="sm">
                        删除
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">🔮</span>
                        <h3 className="font-medium">Claude API</h3>
                        <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                          当前激活
                        </span>
                      </div>
                      <p className="text-sm text-gray-500">sk-ant-***def456</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        编辑
                      </Button>
                      <Button variant="destructive" size="sm">
                        删除
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                ⚙️ 设置
              </h2>

              <div className="space-y-4">
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-700">环境变量路径</span>
                  <Input value="~/.env" className="w-48" readOnly />
                </div>

                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-700">
                    自动重启Windsurf
                  </span>
                  <Button variant="outline" size="sm">
                    ✅ 启用
                  </Button>
                </div>

                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-gray-700">主题</span>
                  <Button variant="outline" size="sm">
                    🌙 暗色
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client'

import { Badge } from '@/components/ui/badge'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import { CodeBlock } from '@/components/code-block'

const snippets = {
  curl: `curl -X POST "https://api.vtsr.vn/predict/image" \\
  -H "accept: application/json" \\
  -H "Content-Type: multipart/form-data" \\
  -F "file=@traffic.jpg" \\
  -F "model=yolov8m" \\
  -F "conf=0.5"`,
  python: `import requests

url = "https://api.vtsr.vn/predict/json"
files = {"file": open("traffic.jpg", "rb")}
data = {"model": "yolov8m", "conf": 0.5}

response = requests.post(url, files=files, data=data)
result = response.json()

for det in result["detections"]:
    print(det["label"], det["confidence"])`,
  javascript: `const form = new FormData()
form.append("file", fileInput.files[0])
form.append("model", "yolov8m")
form.append("conf", "0.5")

const res = await fetch("https://api.vtsr.vn/predict/json", {
  method: "POST",
  body: form,
})
const data = await res.json()
console.log(data.detections)`,
}

export function ApiSnippets() {
  return (
    <Tabs defaultValue="curl">
      <TabsList>
        <TabsTrigger value="curl">cURL</TabsTrigger>
        <TabsTrigger value="python">Python</TabsTrigger>
        <TabsTrigger value="javascript">JavaScript</TabsTrigger>
      </TabsList>
      <TabsContent value="curl">
        <CodeBlock code={snippets.curl} language="bash" />
      </TabsContent>
      <TabsContent value="python">
        <CodeBlock code={snippets.python} language="python" />
      </TabsContent>
      <TabsContent value="javascript">
        <CodeBlock code={snippets.javascript} language="javascript" />
      </TabsContent>
    </Tabs>
  )
}

export function MethodBadge({ method }: { method: string }) {
  const color =
    method === 'POST'
      ? 'bg-success text-success-foreground'
      : 'bg-primary text-primary-foreground'
  return (
    <Badge className={`shrink-0 font-mono ${color}`}>{method}</Badge>
  )
}

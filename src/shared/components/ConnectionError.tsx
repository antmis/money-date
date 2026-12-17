import { PageContainer } from '@/shared/layout'
import { Button, Card, YStack } from '@/ui'

export function ConnectionError() {
  return (
    <PageContainer>
      <YStack align="center" justify="center" className="py-24">
        <Card
          className="w-full max-w-sm"
          title="Can't reach the server"
          description="Money Date couldn't connect to its database. Wait a moment, then try again."
          footer={<Button className="w-full" onClick={() => window.location.reload()}>Try again</Button>}
        />
      </YStack>
    </PageContainer>
  )
}

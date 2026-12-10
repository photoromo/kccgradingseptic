import { Card, Stack, Heading, Text, Box } from '@sanity/ui';

const items: [string, string[]][] = [
  ['Add a project', ['Open Projects, tap the + button.', 'Type a title, pick the county and services, add the cover photo and gallery from your phone camera roll.', 'Turn on "Featured on homepage" to show it in Recent work.', 'Tap Publish. The site updates in about 2 minutes.']],
  ['Swap the hero photo', ['Open Site settings, replace the Hero photo, set the focal point by dragging the hotspot circle.', 'Tap Publish.']],
  ['Change a service photo or description', ['Open Services, then Septic, Site work or Land care.', 'Under "Services with photos", tap a tile. Replace the photo, or edit the name or short description.', 'Tap Publish.']],
  ['Add a review', ['Open Reviews, tap the + button.', 'Type the customer name and paste their words exactly. Pick Direct for a text, email or in person review, or Google for one copied from Google.', 'Set Status to Showing and tap Publish. Set it to Hidden any time to take it down.']],
  ['Make and send an invoice', ['Open Invoices, tap the + button. The number fills in for you.', 'Enter the customer, add line items (description, quantity, price each), and any tax, discount or deposit. It saves as you type.', 'Open the Invoice tab to see it. Download the PDF or a picture, or tap Share or email to send it from your phone.', 'To change it later, open it from the Invoices list, edit, and send again.']],
];

export function HelpTool() {
  return (
    <Box padding={4}>
      <Stack space={5}>
        <Heading size={3}>How do I...</Heading>
        {items.map(([h, steps]) => (
          <Card key={h} padding={4} radius={2} shadow={1}>
            <Stack space={3}>
              <Heading size={1}>{h}</Heading>
              {steps.map((s, i) => <Text key={i} size={2}>{i + 1}. {s}</Text>)}
            </Stack>
          </Card>
        ))}
      </Stack>
    </Box>
  );
}

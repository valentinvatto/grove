# All the components

Back to [Start here](Start%20here.md)

Import each one from its own address: `NavBar` comes from `@valentinvatto/grove/navBar`. The gallery (`pnpm loupe`
in Grove's repo) shows them all live, with every prop and the code to copy.

## Layout

| Component | What it's for |
| --- | --- |
| `Container` | Centres content and keeps it from growing too wide, with the same gutter at every edge. |
| `Divider` | A thin line between two things. |
| `Grid` | Columns that follow the width of the screen. |
| `Inline` | Puts things next to each other with one even gap, and wraps. |
| `Page` | The outer frame of a page: a skip link, the header, the content and the footer. |
| `Section` | The space above and below one part of a page. |
| `Stack` | Puts things under each other with one even gap. |
| `Surface` | A plain box with the right background, edge and corners. |

## Typography

| Component | What it's for |
| --- | --- |
| `Icon` | One Lucide icon, in one of four sizes and the colour of the text around it. |
| `Text` | All text: titles, body, labels and captions, in their right size. |
| `VisuallyHidden` | Text for screen readers only. |

## Actions

| Component | What it's for |
| --- | --- |
| `Button` | Triggers an action, or navigates when it has an href. |
| `IconButton` | A button that shows only an icon. Give it a selection and it is a toggle. |
| `Link` | Text that navigates. It is always underlined. |

## Fields

| Component | What it's for |
| --- | --- |
| `NumberField` | A number, with buttons to lower and raise it. |
| `SearchField` | A text field for searching, with a clear button. |
| `Select` | Picks one option from a list. |
| `TextArea` | Several lines of text. It grows with what is typed, then scrolls. |
| `TextField` | One line of text, with its label, hint and error message. |

## Choices

| Component | What it's for |
| --- | --- |
| `Checkbox` | A yes or no that takes effect with the form around it. |
| `CheckboxGroup` | Several checkboxes under one label. |
| `RadioGroup` | Picks one of a few options that should all stay visible. Each Radio takes a value, a label, and optionally description and isDisabled. |
| `SegmentedControl` | Picks one of a few short options that change a view. |
| `Slider` | Picks a number in a range, such as a volume. |
| `Switch` | Turns one setting on or off at once. |
| `TagGroup` | Filter chips to choose from, or tags that can be removed. |

## Overlays

| Component | What it's for |
| --- | --- |
| `ConfirmDialog` | "Are you sure?", with the action named on its button. |
| `Dialog` | A window over the page that asks for attention or input. |
| `Menu` | A list of actions behind a button. |
| `Popover` | A floating panel with any content, attached to what opened it. |
| `Sheet` | A panel that slides in from the bottom or the side. |
| `Tooltip` | A short hint for an icon or for cut-off text. Touch screens never show it. |

## Feedback

| Component | What it's for |
| --- | --- |
| `Alert` | A message that stays in the page or form it is about. |
| `EmptyState` | Says why there is nothing here, and what to do about it. |
| `ProgressBar` | How far along something is. |
| `Skeleton` | Holds the place of content that is loading. |
| `Spinner` | Shows that something is busy, when how long is unknown. |
| `Toast` | A brief message that comes and goes. Place ToastRegion once, then call toast.show from anywhere. |

## Navigation

| Component | What it's for |
| --- | --- |
| `Accordion` | Sections that open one at a time, such as questions and answers. |
| `Breadcrumbs` | Shows where a page sits in the site, with a way back. |
| `Footer` | The bottom of every page. |
| `NavBar` | The site's header. Its links move into a menu whenever they do not fit. |
| `Pagination` | Moves between the pages of a long list. |
| `Tabs` | Switches between views of the same content, or filters a list. |

## Content

| Component | What it's for |
| --- | --- |
| `Avatar` | A small picture of a person or a thing, with its initials when there is none. |
| `Badge` | A small label for a status or a category. |
| `Banner` | A wide picture with a title, text and actions over it. |
| `Card` | A block for one thing in a grid: a picture, a title, some text and its actions. |
| `Image` | A picture that keeps its space while it loads and copes when it cannot. |
| `List` | A column of similar things. Each ListRow takes a title, and optionally media, description, meta, actions, href or onPress, isSelected and isDisabled. |
| `Table` | Rows of data to compare, with columns that can sort. |

## Not a component

| Import | From | What it's for |
| --- | --- | --- |
| `ThemeProvider` | `@valentinvatto/grove` | Goes around your whole site, once |
| `useTheme` | `@valentinvatto/grove` | The palette in use |
| `useMediaQuery`, `breakpoints` | `@valentinvatto/grove` | Asks how wide the screen is, for what CSS can't do |
| `grove`, `Palette` | `@valentinvatto/grove` | The default colours, to start [your own](06%20Your%20own%20colours.md) from |
| `toast` | `@valentinvatto/grove/toast` | Shows a message from anywhere |
| the icons Grove uses | `@valentinvatto/grove/icons` | Every other icon is in `lucide-react` |

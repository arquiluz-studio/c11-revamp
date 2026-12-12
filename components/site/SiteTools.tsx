import { LIVE_COUNTRIES, type AppLocale, type CountryCode } from '@/config/countries'
import { CountrySwitcher } from './CountrySwitcher'

export type LocaleHrefs = Partial<Record<AppLocale, string>>

export function SiteTools({ country, localeHrefs }: { country: CountryCode; localeHrefs?: LocaleHrefs }) {
  return <CountrySwitcher current={country} countries={[...LIVE_COUNTRIES]} localeHrefs={localeHrefs} />
}

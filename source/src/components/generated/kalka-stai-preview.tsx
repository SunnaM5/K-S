import report from '../../../assets/public-stai-report.webp'
import {tr} from './kalka-content'
import type {Locale} from './kalka-content'

export const staiReportLabel=[
 'Пример отчёта об оценке недвижимости',
 'Ko‘chmas mulkni baholash hisoboti namunasi',
 'Sample property valuation report'
] as const

export function StaiPreview({lang}:{lang:Locale}){
 return <img className="kalka-stai-report" src={report} alt={tr(lang,staiReportLabel)} width="514" height="507" decoding="async"/>
}

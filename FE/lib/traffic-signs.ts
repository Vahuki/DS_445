export const groupColor: Record<string, string> = {
  'Biển báo cấm': '#EF4444',
  'Biển báo nguy hiểm': '#F59E0B',
  'Biển hiệu lệnh': '#2563EB',
  'Biển chỉ dẫn': '#06B6D4',
}

export const SIGN_MAP: Record<string, string> = {
  'OTHER': 'Biển báo khác',
  'P-102': 'Cấm đi ngược chiều',
  'P-103A': 'Cấm ô tô',
  'P-103B': 'Cấm ô tô rẽ phải',
  'P-103C': 'Cấm ô tô rẽ trái',
  'P-104': 'Cấm xe máy',
  'P-106A': 'Cấm ô tô tải',
  'P-106B': 'Cấm ô tô tải > 2.5T',
  'P-107A': 'Cấm ô tô khách và xe máy',
  'P-112': 'Cấm người đi bộ',
  'P-115': 'Hạn chế trọng lượng xe',
  'P-117': 'Hạn chế chiều cao',
  'P-123A': 'Cấm rẽ trái',
  'P-123B': 'Cấm rẽ phải',
  'P-124A': 'Cấm quay đầu',
  'P-124B': 'Cấm ô tô quay đầu',
  'P-124C': 'Cấm rẽ trái và quay đầu',
  'P-125': 'Cấm vượt',
  'P-127': 'Tốc độ tối đa',
  'P-128': 'Cấm sử dụng còi',
  'P-130': 'Cấm dừng và đỗ xe',
  'P-131A': 'Cấm đỗ xe',
  'P-137': 'Cấm đi thẳng và rẽ',
  'P-245A': 'Đi chậm',
  'W-201A': 'Chỗ ngoặt vòng bên trái',
  'W-201B': 'Chỗ ngoặt vòng bên phải',
  'W-202A': 'Nhiều chỗ ngoặt nguy hiểm',
  'W-202B': 'Nhiều chỗ ngoặt nguy hiểm (Trái)',
  'W-203B': 'Đường hẹp bên phải',
  'W-203C': 'Đường hẹp bên trái',
  'W-205A': 'Đường giao nhau',
  'W-205B': 'Đường giao nhau (Ngã ba)',
  'W-205D': 'Đường giao nhau (Ngã ba)',
  'W-207A': 'Giao nhau đường không ưu tiên',
  'W-207B': 'Giao nhau đường không ưu tiên (Ngã ba)',
  'W-207C': 'Giao nhau đường không ưu tiên (Ngã ba)',
  'W-208': 'Giao nhau với đường ưu tiên',
  'W-209': 'Giao nhau có tín hiệu đèn',
  'W-210': 'Giao nhau với đường sắt',
  'W-212': 'Cầu hẹp',
  'W-219': 'Dốc xuống nguy hiểm',
  'W-224': 'Đường người đi bộ cắt ngang',
  'W-225': 'Trẻ em',
  'W-227': 'Công trường',
  'W-233': 'Nguy hiểm khác',
  'W-235': 'Đường đôi',
  'W-245A': 'Đi chậm',
  'R-301A': 'Hướng đi phải theo (Thẳng)',
  'R-301B': 'Hướng đi phải theo (Phải)',
  'R-301C': 'Hướng đi phải theo (Trái)',
  'R-301D': 'Hướng đi phải theo (Trái)',
  'R-301E': 'Hướng đi phải theo (Phải)',
  'R-302A': 'Hướng đi vòng chướng ngại vật (Trái)',
  'R-302B': 'Hướng đi vòng chướng ngại vật (Phải)',
  'R-303': 'Nơi giao nhau vòng xuyến',
  'R-411': 'Hướng đi trên mỗi làn',
  'R-412A': 'Làn đường ô tô khách',
  'R-412B': 'Làn đường ô tô con',
  'R-412C': 'Làn đường ô tô tải',
  'R-412D': 'Làn đường xe máy',
  'R-407A': 'Đường một chiều',
  'R-409': 'Chỗ quay xe',
  'R-425': 'Bệnh viện',
  'R-434': 'Bến xe buýt',
  // Keep the I- aliases just in case future models or legacy data use them
  'I-407A': 'Đường một chiều',
  'I-408': 'Nơi đỗ xe',
  'I-409': 'Chỗ quay xe',
  'I-423A': 'Vị trí người đi bộ sang ngang',
  'I-424A': 'Cầu vượt người đi bộ',
  'I-425': 'Bệnh viện',
  'I-434': 'Bến xe buýt',
  'S-509A': 'Biển phụ chỉ hướng',
}

export type Detection = {
  id: number
  label: string
  group: string
  confidence: number
  box: { x: number; y: number; w: number; h: number }
}

export function parseDetections(data: any, originalWidth: number, originalHeight: number): Detection[] {
  return (data.detections || []).map((d: any, index: number) => {
    let groupName = 'Biển báo cấm'
    const rawLabel = d.label.toUpperCase()

    if (rawLabel.startsWith('P')) groupName = 'Biển báo cấm'
    else if (rawLabel.startsWith('W')) groupName = 'Biển báo nguy hiểm'
    else if (rawLabel.startsWith('R')) groupName = 'Biển hiệu lệnh'
    else if (rawLabel.startsWith('I')) groupName = 'Biển chỉ dẫn'
    else if (rawLabel.startsWith('S')) groupName = 'Biển phụ'
    else {
      const labelLower = d.label.toLowerCase()
      if (labelLower.includes('prohibitory') || labelLower.includes('cấm')) groupName = 'Biển báo cấm'
      else if (labelLower.includes('warning') || labelLower.includes('nguy hiểm')) groupName = 'Biển báo nguy hiểm'
      else if (labelLower.includes('mandatory') || labelLower.includes('hiệu lệnh')) groupName = 'Biển hiệu lệnh'
      else if (labelLower.includes('chỉ dẫn') || labelLower.includes('indication')) groupName = 'Biển chỉ dẫn'
      else if (groupColor[d.label]) groupName = d.label
    }

    const displayLabel = SIGN_MAP[rawLabel] ? SIGN_MAP[rawLabel] : d.label

    const boxW = (d.bounding_box.x2 - d.bounding_box.x1) / originalWidth
    const boxH = (d.bounding_box.y2 - d.bounding_box.y1) / originalHeight
    const boxX = d.bounding_box.x1 / originalWidth
    const boxY = d.bounding_box.y1 / originalHeight

    return {
      id: index + 1,
      label: displayLabel,
      group: groupName,
      confidence: d.confidence,
      box: { x: boxX, y: boxY, w: boxW, h: boxH },
    }
  })
}

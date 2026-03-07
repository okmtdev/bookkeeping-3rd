import { Account } from '@/types';

export const accounts: Account[] = [
  // 資産 (Assets)
  { name: '現金', category: 'asset', description: '手元にある紙幣や硬貨' },
  { name: '当座預金', category: 'asset', description: '当座預金口座の残高' },
  { name: '普通預金', category: 'asset', description: '普通預金口座の残高' },
  { name: '定期預金', category: 'asset', description: '定期預金の残高' },
  { name: '受取手形', category: 'asset', description: '取引先から受け取った手形' },
  { name: '売掛金', category: 'asset', description: '商品を売り上げた際の未回収代金' },
  { name: '商品', category: 'asset', description: '販売目的で保有する物品' },
  { name: '繰越商品', category: 'asset', description: '期末に残っている商品の在庫' },
  { name: '前払金', category: 'asset', description: '商品の購入代金を事前に支払ったもの' },
  { name: '前払費用', category: 'asset', description: '翌期以降の費用を前払いしたもの' },
  { name: '未収入金', category: 'asset', description: '営業外の未回収代金' },
  { name: '未収収益', category: 'asset', description: '当期に発生した未収の収益' },
  { name: '貸付金', category: 'asset', description: '他者に貸し付けた金銭' },
  { name: '仮払金', category: 'asset', description: '使途や金額が未確定の支出' },
  { name: '立替金', category: 'asset', description: '他者のために一時的に立て替えた金銭' },
  { name: '建物', category: 'asset', description: '事業用の建築物' },
  { name: '備品', category: 'asset', description: '机・椅子・パソコンなどの事業用備品' },
  { name: '車両運搬具', category: 'asset', description: '事業用の車両' },
  { name: '土地', category: 'asset', description: '事業用の土地' },
  { name: '消耗品', category: 'asset', description: '未使用の消耗品' },

  // 負債 (Liabilities)
  { name: '支払手形', category: 'liability', description: '取引先に振り出した手形' },
  { name: '買掛金', category: 'liability', description: '商品を仕入れた際の未払い代金' },
  { name: '前受金', category: 'liability', description: '商品代金を事前に受け取ったもの' },
  { name: '前受収益', category: 'liability', description: '翌期以降の収益を前受けしたもの' },
  { name: '未払金', category: 'liability', description: '営業外の未払い代金' },
  { name: '未払費用', category: 'liability', description: '当期に発生した未払いの費用' },
  { name: '借入金', category: 'liability', description: '他者から借り入れた金銭' },
  { name: '仮受金', category: 'liability', description: '内容が未確定の入金' },
  { name: '預り金', category: 'liability', description: '一時的に預かっている金銭（源泉徴収など）' },
  { name: '所得税預り金', category: 'liability', description: '従業員の給与から天引きした所得税' },
  { name: '貸倒引当金', category: 'liability', description: '将来の貸倒れに備えた引当金' },
  { name: '減価償却累計額', category: 'liability', description: '固定資産の減価償却の累計' },

  // 純資産 (Equity)
  { name: '資本金', category: 'equity', description: '出資者が拠出した元手' },
  { name: '引出金', category: 'equity', description: '店主が事業から私的に引き出した金銭' },

  // 収益 (Revenue)
  { name: '売上', category: 'revenue', description: '商品の販売による収入' },
  { name: '受取利息', category: 'revenue', description: '預金や貸付金から得られる利息' },
  { name: '受取手数料', category: 'revenue', description: '仲介などで受け取る手数料' },
  { name: '受取家賃', category: 'revenue', description: '不動産の貸付による家賃収入' },
  { name: '受取地代', category: 'revenue', description: '土地の貸付による地代収入' },
  { name: '固定資産売却益', category: 'revenue', description: '固定資産を帳簿価額より高く売却した利益' },
  { name: '雑益', category: 'revenue', description: '少額・臨時の営業外収益' },
  { name: '償却債権取立益', category: 'revenue', description: '過去に貸倒処理した債権を回収した利益' },
  { name: '貸倒引当金戻入', category: 'revenue', description: '貸倒引当金の取り崩し益' },

  // 費用 (Expenses)
  { name: '仕入', category: 'expense', description: '販売するための商品の購入費用' },
  { name: '給料', category: 'expense', description: '従業員に支払う給与' },
  { name: '広告宣伝費', category: 'expense', description: '広告や宣伝にかかる費用' },
  { name: '旅費交通費', category: 'expense', description: '出張や通勤にかかる交通費' },
  { name: '通信費', category: 'expense', description: '電話・インターネット・郵便等の費用' },
  { name: '消耗品費', category: 'expense', description: '文房具等の消耗品の購入費' },
  { name: '水道光熱費', category: 'expense', description: '水道・電気・ガスの使用料' },
  { name: '支払家賃', category: 'expense', description: '事務所等の賃借料' },
  { name: '支払地代', category: 'expense', description: '土地の賃借料' },
  { name: '支払利息', category: 'expense', description: '借入金に対する利息' },
  { name: '支払手数料', category: 'expense', description: '銀行等への各種手数料' },
  { name: '保険料', category: 'expense', description: '火災保険・損害保険等の費用' },
  { name: '租税公課', category: 'expense', description: '固定資産税・印紙税等の税金' },
  { name: '雑費', category: 'expense', description: '少額・臨時の営業費用' },
  { name: '雑損', category: 'expense', description: '少額・臨時の営業外損失' },
  { name: '減価償却費', category: 'expense', description: '固定資産の価値減少を計上する費用' },
  { name: '貸倒損失', category: 'expense', description: '回収不能になった債権の損失' },
  { name: '貸倒引当金繰入', category: 'expense', description: '貸倒引当金を積み増す費用' },
  { name: '固定資産売却損', category: 'expense', description: '固定資産を帳簿価額より安く売却した損失' },
];

export function getAccountByName(name: string): Account | undefined {
  return accounts.find((a) => a.name === name);
}

export function getAccountsByCategory(category: Account['category']): Account[] {
  return accounts.filter((a) => a.category === category);
}

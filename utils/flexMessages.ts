export const createInviteFlexMessage = (
  inviterName: string,
  inviteCode: string,
  liffId: string
) => {
  const inviteUrl = `https://liff.line.me/${liffId}?ref=${inviteCode}`;

  return {
    type: 'flex',
    altText: `${inviterName} 邀請你加入！`,
    contents: {
      type: 'bubble',
      hero: {
        type: 'image',
        url: 'https://scdn.line-apps.com/n/channel_devcenter/img/fx/01_1_cafe.png',
        size: 'full',
        aspectRatio: '20:13',
        aspectMode: 'cover',
      },
      body: {
        type: 'box',
        layout: 'vertical',
        contents: [
          {
            type: 'text',
            text: '🎉 專屬邀請',
            weight: 'bold',
            size: 'xl',
            color: '#1DB446',
          },
          {
            type: 'box',
            layout: 'vertical',
            margin: 'lg',
            spacing: 'sm',
            contents: [
              {
                type: 'text',
                text: `${inviterName} 邀請你一起加入`,
                wrap: true,
                color: '#666666',
                size: 'sm',
              },
              {
                type: 'text',
                text: '立即加入享有新人優惠！',
                wrap: true,
                color: '#666666',
                size: 'sm',
              },
            ],
          },
          {
            type: 'box',
            layout: 'vertical',
            margin: 'lg',
            contents: [
              {
                type: 'text',
                text: `邀請碼：${inviteCode}`,
                size: 'sm',
                color: '#999999',
                align: 'center',
              },
            ],
          },
        ],
      },
      footer: {
        type: 'box',
        layout: 'vertical',
        spacing: 'sm',
        contents: [
          {
            type: 'button',
            style: 'primary',
            height: 'sm',
            action: {
              type: 'uri',
              label: '立即加入',
              uri: inviteUrl,
            },
            color: '#1DB446',
          },
        ],
        flex: 0,
      },
    },
  };
};

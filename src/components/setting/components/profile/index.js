// import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { isEmpty } from '@/lib/utils';
// import { useState } from 'react';
// import useUpdateUser from '../../hooks/useUpdateUser';

const Profile = ({ userData }) => {
//   if (userLoading)
    // return <div className="text-white text-center">....Loading</div>;
  // const {handleSubmit,onSubmit}=useUpdateUser();
  const userName = !isEmpty(userData?.username) ? userData.username : '';
  // const [nickname, setNickname] = useState(userName);

  // const handleNicknameChange = (event) => {
  //     setNickname(event.target.value);
  // };

  return (
    <section className="border border-[rgb(var(--lb-blue-300))] rounded">
      <form >
        <div className="p-4 border-b border-[rgb(var(--lb-blue-300))]">
          <div className="mb-2">
            <div className="text-white text-[14px] font-bold">Username</div>
            <div className="text-[rgb(var(--lb-blue-250))] text-[13px] mb-2">
              (The username and email are the only credentials for login)
            </div>
            <Input
              className="border border-[rgb(var(--lb-blue-200))] w-[55%]"
              placeholder={userName}
              disabled
            />
          </div>
          <div className="text-white text-[14px] font-bold">
            Nickname <span className="text-red-500">*</span>
          </div>
          <Input
            disabled
            // value={nickname}
            value={userName}
            // onChange={handleNicknameChange}
            className="border border-[rgb(var(--lb-blue-200))] w-[55%]"
          />
        </div>
        {/* <div className="mt-0 p-4 flex justify-end">
          <Button
            type="submit"
            className="bg-green-500 py-2  text-white rounded hover:bg-green-600"
          >
            Update
          </Button>
        </div> */}
      </form>
    </section>
  );
};
export default Profile;
